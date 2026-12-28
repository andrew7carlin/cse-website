import { useLocation } from 'react-router-dom';

/**
 * Per-page <head> tags. React 19 hoists <title>, <meta>, and <link> rendered
 * from any component into the document <head> automatically, so we no longer
 * need react-helmet-async (which silently breaks on React 19).
 *
 * @param {Object} props
 * @param {string} props.title - Page title
 * @param {string} props.description - Meta description
 * @param {string} props.canonical - Canonical URL (optional — auto-derived from current route if omitted)
 * @param {string} props.image - OG image path (relative to site root)
 * @param {boolean} props.noindex - When true, adds <meta name="robots" content="noindex"> so the page is excluded from search indexes (use for /thank-you, /preview, etc.)
 * @param {string} props.type - Open Graph type: 'website' (default) or 'article' for blog posts
 * @param {string} props.publishedTime - ISO date the article was published (articles only)
 * @param {string} props.modifiedTime - ISO date of the article's last real edit (articles only)
 */
const SEO = ({
    title = 'Canyon State Enterprises',
    description = 'Arizona\'s trusted multi-trade construction company. Roofing, stucco, HVAC, plumbing, and more across the Southwest.',
    canonical,
    image = '/og-image.jpg',
    noindex = false,
    type = 'website',
    publishedTime,
    modifiedTime
}) => {
    const location = useLocation();
    const siteUrl = 'https://canyonstateaz.com';
    const resolvedCanonical = canonical || `${siteUrl}${location.pathname}`;

    // Brand suffix logic: if the caller's title already mentions the brand in
    // any form ("Canyon State", "Canyon State Enterprises", "Canyon State
    // Jobs"...), use it verbatim — the SEO spec supplies fully-formed titles.
    // Only brandless titles get " | Canyon State Enterprises" appended.
    const hasBrandSuffix = /\bCanyon State\b/i.test(title);
    const fullTitle = hasBrandSuffix
        ? title
        : `${title} | Canyon State Enterprises`;

    const ogImage = image.startsWith('http') ? image : `${siteUrl}${image}`;

    return (
        <>
            <title>{fullTitle}</title>
            <meta name="title" content={fullTitle} />
            <meta name="description" content={description} />

            <meta property="og:type" content={type} />
            {type === 'article' && publishedTime && (
                <meta property="article:published_time" content={publishedTime} />
            )}
            {type === 'article' && modifiedTime && (
                <meta property="article:modified_time" content={modifiedTime} />
            )}
            <meta property="og:url" content={resolvedCanonical} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={ogImage} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:site_name" content="Canyon State Enterprises" />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={resolvedCanonical} />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={ogImage} />

            {!noindex && <link rel="canonical" href={resolvedCanonical} />}

            {noindex && <meta name="robots" content="noindex, nofollow" />}
        </>
    );
};

export default SEO;
