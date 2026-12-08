/**
 * Netlify Scheduled Function: Instagram feed sync (runs hourly)
 *
 * Pulls the newest posts from the company Instagram account, copies each
 * video and cover image to Bunny Storage (served from the same CDN as the
 * hero video), and saves the list to Netlify Blobs. The home page's social
 * section reads that list through /.netlify/functions/instagram-feed.
 *
 * Environment variables (set in Netlify, never committed):
 *   INSTAGRAM_ACCESS_TOKEN   Long-lived token (Instagram API with Instagram
 *                            Login) for the company account. Used the first
 *                            time; after that the renewed token kept in
 *                            Netlify Blobs is used, until a different token
 *                            is set here. Needs the Functions scope.
 *   BUNNY_STORAGE_ZONE       Storage zone name behind the CDN below.
 *   BUNNY_STORAGE_PASSWORD   Storage zone password (FTP & API access).
 *   BUNNY_STORAGE_HOST       Optional, defaults to storage.bunnycdn.com.
 *   BUNNY_CDN_URL            Optional, defaults to https://cse-media.b-cdn.net.
 *
 * If anything fails, the last good list stays in place, so the site keeps
 * showing it. With no list at all, the section shows its photo collage.
 */

import { createHash } from 'node:crypto';
import { getStore } from '@netlify/blobs';

export const config = { schedule: '@hourly' };

const GRAPH = 'https://graph.instagram.com';
const FIELDS = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp';
const POST_LIMIT = 12;
const FOLDER = 'instagram';
// Instagram long-lived tokens last 60 days; renew weekly to stay well inside.
const TOKEN_RENEW_MS = 7 * 24 * 60 * 60 * 1000;
// Scheduled functions stop at 30 seconds. Stop starting new copies at 18s
// and pick the rest up on the next run.
const COPY_BUDGET_MS = 18 * 1000;
const CAPTION_MAX = 160;

const log = (...args) => console.log('[instagram-sync]', ...args);

// Fingerprint of the token set in Netlify, so a new token pasted there later
// replaces the renewed one kept in Blobs. The token itself is never logged.
const fingerprint = (value) => createHash('sha256').update(value).digest('hex');

const getToken = async (store) => {
    const envToken = process.env.INSTAGRAM_ACCESS_TOKEN;
    let saved = await store.get('token', { type: 'json' });
    if (envToken && saved && saved.seed !== fingerprint(envToken)) {
        log('new token set in Netlify, using it');
        saved = null;
    }
    const token = saved?.token || envToken;
    if (!token) return null;

    const age = saved?.renewedAt ? Date.now() - Date.parse(saved.renewedAt) : Infinity;
    if (age < TOKEN_RENEW_MS) return token;

    try {
        // Instagram API with Instagram Login: long-lived tokens (60 days) are
        // renewed with ig_refresh_token once they are at least 24 hours old.
        const url = `${GRAPH}/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(token)}`;
        const res = await fetch(url);
        const body = await res.json();
        if (res.ok && body.access_token) {
            await store.setJSON('token', {
                token: body.access_token,
                renewedAt: new Date().toISOString(),
                seed: envToken ? fingerprint(envToken) : saved?.seed,
            });
            log('token renewed');
            return body.access_token;
        }
        log('token renew failed', res.status, body?.error?.message);
    } catch (err) {
        log('token renew error', err.message);
    }
    return token;
};

const shortCaption = (caption) => {
    const text = String(caption || '').replace(/\s+/g, ' ').trim();
    if (text.length <= CAPTION_MAX) return text;
    return `${text.slice(0, CAPTION_MAX).replace(/\s+\S*$/, '')}…`;
};

const bunny = () => {
    const zone = process.env.BUNNY_STORAGE_ZONE;
    const password = process.env.BUNNY_STORAGE_PASSWORD;
    if (!zone || !password) return null;
    const host = process.env.BUNNY_STORAGE_HOST || 'storage.bunnycdn.com';
    const cdn = (process.env.BUNNY_CDN_URL || 'https://cse-media.b-cdn.net').replace(/\/$/, '');
    return {
        storageUrl: (name) => `https://${host}/${zone}/${FOLDER}/${name}`,
        cdnUrl: (name) => `${cdn}/${FOLDER}/${name}`,
        headers: { AccessKey: password },
    };
};

// Copy one Instagram file to Bunny. Returns the CDN URL, or null on failure.
const copyToBunny = async (b, sourceUrl, name, contentType) => {
    const src = await fetch(sourceUrl);
    if (!src.ok) throw new Error(`download ${name} ${src.status}`);
    const data = Buffer.from(await src.arrayBuffer());
    const put = await fetch(b.storageUrl(name), {
        method: 'PUT',
        headers: { ...b.headers, 'Content-Type': contentType },
        body: data,
    });
    if (!put.ok) throw new Error(`upload ${name} ${put.status}`);
    return b.cdnUrl(name);
};

const removeFromBunny = async (b, name) => {
    try {
        await fetch(b.storageUrl(name), { method: 'DELETE', headers: b.headers });
    } catch (err) {
        log('delete failed', name, err.message);
    }
};

export default async () => {
    const started = Date.now();
    const store = getStore('instagram');
    const b = bunny();
    const token = await getToken(store);

    if (!token || !b) {
        log('not set up yet: missing', !token ? 'INSTAGRAM_ACCESS_TOKEN' : 'Bunny storage settings');
        return;
    }

    let posts;
    try {
        const res = await fetch(`${GRAPH}/me/media?fields=${FIELDS}&limit=${POST_LIMIT}&access_token=${encodeURIComponent(token)}`);
        const body = await res.json();
        if (!res.ok) throw new Error(`${res.status} ${body?.error?.message || ''}`);
        posts = body.data || [];
    } catch (err) {
        log('could not read Instagram, keeping last list:', err.message);
        return;
    }

    const previous = (await store.get('feed', { type: 'json' })) || { items: [] };
    const known = new Map(previous.items.map((item) => [item.id, item]));
    const items = [];

    for (const post of posts) {
        const done = known.get(post.id);
        const base = {
            id: post.id,
            caption: shortCaption(post.caption),
            permalink: post.permalink,
            timestamp: post.timestamp,
        };

        if (done) {
            items.push({ ...done, ...base });
            continue;
        }
        if (Date.now() - started > COPY_BUDGET_MS) continue; // next run

        try {
            if (post.media_type === 'VIDEO') {
                const poster = post.thumbnail_url
                    ? await copyToBunny(b, post.thumbnail_url, `${post.id}.jpg`, 'image/jpeg')
                    : null;
                if (post.media_url) {
                    const src = await copyToBunny(b, post.media_url, `${post.id}.mp4`, 'video/mp4');
                    items.push({ ...base, type: 'video', src, poster });
                } else if (poster) {
                    // Licensed audio: Instagram withholds the video file, so the
                    // player shows the cover and sends visitors to Instagram.
                    items.push({ ...base, type: 'link', poster });
                }
            } else if (post.media_url) {
                const src = await copyToBunny(b, post.media_url, `${post.id}.jpg`, 'image/jpeg');
                items.push({ ...base, type: 'image', src, poster: src });
            }
        } catch (err) {
            log('copy failed, will retry next run:', post.id, err.message);
        }
    }

    // Drop files for posts that are gone from the account's newest posts.
    const keep = new Set(items.map((item) => item.id));
    for (const old of previous.items) {
        if (keep.has(old.id)) continue;
        if (posts.some((p) => p.id === old.id)) continue; // still listed, copy pending
        await removeFromBunny(b, `${old.id}.jpg`);
        if (old.type === 'video') await removeFromBunny(b, `${old.id}.mp4`);
    }

    items.sort((a, b2) => Date.parse(b2.timestamp) - Date.parse(a.timestamp));
    await store.setJSON('feed', { updatedAt: new Date().toISOString(), items });
    log(`saved ${items.length} posts in ${Date.now() - started}ms`);
};
