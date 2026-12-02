import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import styles from './InstagramPlayer.module.css';

const formatDate = (iso) => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const SWIPE_PX = 40;

/**
 * Phone-shaped player for the company's newest Instagram posts.
 * Shows one post at a time with its cover image. Videos load only when a
 * visitor taps play, and start muted with controls so they choose sound.
 */
const InstagramPlayer = ({ items, profileUrl }) => {
    const [index, setIndex] = useState(0);
    const [playing, setPlaying] = useState(false);
    const videoRef = useRef(null);
    const touchX = useRef(null);

    const item = items[index];
    const count = items.length;

    useEffect(() => {
        if (playing && videoRef.current) {
            videoRef.current.play().catch(() => setPlaying(false));
        }
    }, [playing]);

    // Moving to another post stops the video and shows the next cover.
    const go = (step) => {
        setPlaying(false);
        setIndex((i) => (i + step + count) % count);
    };

    const onKeyDown = (e) => {
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
    };
    const onTouchStart = (e) => {
        touchX.current = e.touches[0].clientX;
    };
    const onTouchEnd = (e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > SWIPE_PX) go(dx < 0 ? 1 : -1);
    };

    const label = item.caption || 'Canyon State on Instagram';

    return (
        <div
            className={styles.player}
            role="region"
            aria-roledescription="carousel"
            aria-label="Latest Canyon State Instagram posts"
            onKeyDown={onKeyDown}
        >
            <div className={styles.accentBlock} aria-hidden="true"></div>

            <div className={styles.frame} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
                {item.type === 'video' && playing ? (
                    <video
                        ref={videoRef}
                        className={styles.media}
                        src={item.src}
                        poster={item.poster || undefined}
                        controls
                        muted
                        playsInline
                        preload="auto"
                        aria-label={label}
                    />
                ) : (
                    item.poster && (
                        <img
                            className={styles.media}
                            src={item.poster}
                            alt={label}
                            loading="lazy"
                            decoding="async"
                        />
                    )
                )}

                {item.type === 'video' && !playing && (
                    <button
                        type="button"
                        className={styles.playButton}
                        onClick={() => setPlaying(true)}
                        aria-label="Play video"
                    >
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    </button>
                )}

                {item.type === 'link' && (
                    <a
                        className={styles.playButton}
                        href={item.permalink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Watch on Instagram"
                    >
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    </a>
                )}

                {count > 1 && (
                    <>
                        <button
                            type="button"
                            className={`${styles.arrow} ${styles.prev}`}
                            onClick={() => go(-1)}
                            aria-label="Previous post"
                        >
                            ‹
                        </button>
                        <button
                            type="button"
                            className={`${styles.arrow} ${styles.next}`}
                            onClick={() => go(1)}
                            aria-label="Next post"
                        >
                            ›
                        </button>
                    </>
                )}
            </div>

            <div className={styles.details}>
                <div className={styles.meta}>
                    <span>{formatDate(item.timestamp)}</span>
                    {count > 1 && (
                        <span aria-live="polite">
                            {index + 1} / {count}
                        </span>
                    )}
                </div>
                {item.caption && <p className={styles.caption}>{item.caption}</p>}
                <div className={styles.links}>
                    <a href={item.permalink} target="_blank" rel="noopener noreferrer">
                        View on Instagram
                    </a>
                    <a href={profileUrl} target="_blank" rel="noopener noreferrer">
                        Follow
                    </a>
                </div>
            </div>
        </div>
    );
};

InstagramPlayer.propTypes = {
    items: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.string.isRequired,
            type: PropTypes.oneOf(['video', 'image', 'link']).isRequired,
            src: PropTypes.string,
            poster: PropTypes.string,
            caption: PropTypes.string,
            permalink: PropTypes.string.isRequired,
            timestamp: PropTypes.string,
        })
    ).isRequired,
    profileUrl: PropTypes.string.isRequired,
};

export default InstagramPlayer;
