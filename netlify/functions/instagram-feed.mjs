/**
 * Netlify Function: Instagram feed for the home page social section.
 * Returns the list saved by instagram-sync, or an empty list before setup.
 */

import { getStore } from '@netlify/blobs';

export default async () => {
    let feed = { updatedAt: null, items: [] };
    try {
        const saved = await getStore('instagram').get('feed', { type: 'json' });
        if (saved?.items) feed = saved;
    } catch (err) {
        console.log('[instagram-feed] read failed:', err.message);
    }

    return new Response(JSON.stringify(feed), {
        headers: {
            'Content-Type': 'application/json',
            // Browsers and Netlify's edge keep it for 5 minutes; the sync runs hourly.
            'Cache-Control': 'public, max-age=300',
        },
    });
};
