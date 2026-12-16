/**
 * Blog post metadata.
 *
 * Each post:
 *   - slug          → URL at /blog/{slug}
 *   - title         → headline
 *   - excerpt       → 1-2 sentence preview (used on /blog index + meta description)
 *   - date          → ISO yyyy-mm-dd (sorted desc on the index)
 *   - dateModified  → optional ISO yyyy-mm-dd of the last real edit; schema
 *                     falls back to `date` when it is not set
 *   - author        → display name shown on the article
 *   - heroImage     → imported asset, used as the index card + article hero
 *   - heroImageAlt  → accessibility text for the hero
 *   - readingTime   → "5 min read" – informational, not auto-calculated
 *   - contentLoader → () => import('../content/blog/{slug}.jsx')
 *   - faq           → optional [{ q, a }]; emitted as FAQPage JSON-LD. Must
 *                     match Q&As that are visible in the article body.
 *
 * The contentLoader pattern keeps post bodies out of the main bundle.
 * Each article ships as its own lazy chunk.
 *
 * To add a new post:
 *   1. Add a new entry to the `posts` array (newest first).
 *   2. Create the matching JSX file at src/content/blog/{slug}.jsx.
 *   3. The sitemap generator (scripts/generate-sitemap.mjs) auto-includes it
 *      on the next build.
 */

import heroBettysVillage from '../assets/portfolio/commercial/Bettys_Village_Cover_Las_Vegas_NV.webp';
import heroKingOfTheDesert from '../assets/blog/king-of-the-desert-classic/hero-1600.webp';
import heroKingmanHQ from '../assets/about/kingman-headquarters.webp';
import heroAvidKingman from '../assets/portfolio/commercial/Avid Hotel_Kingman AZ_2.webp';
import heroHighDesertHyundai from '../assets/portfolio/commercial/High Desert Hyundai_Kingman AZ_4.webp';
import heroFireAndIceArena from '../assets/portfolio/commercial/Fire and Ice Arena_Phoenix AZ.webp';

export const posts = [
    {
        slug: 'fire-and-ice-arena-phoenix',
        title: 'How We Built the Outside of the New Fire & Ice Arena in North Phoenix',
        seoTitle: 'How We Built the Fire & Ice Arena in Phoenix',
        seoDescription:
            "Canyon State built the roof, the EIFS, the weatherproofing and more on the new Fire & Ice Arena in North Phoenix. Here's how it went, including the curveballs.",
        excerpt:
            "The new Fire & Ice Arena on Bronco Butte Trail in North Phoenix is hard to miss, and our crews built the outside of it. Here's how it went, the good parts and the curveballs too.",
        date: '2026-12-02',
        author: 'Canyon State Enterprises',
        heroImage: heroFireAndIceArena,
        // Keeps the arena in frame on wide screens and phones.
        heroPosition: '45% 50%',
        heroImageAlt:
            'Aerial view of the Fire & Ice Arena in North Phoenix, Arizona: a large building with teal, light blue and yellow EIFS walls, a hotel going up next door and desert mountains behind.',
        readingTime: '5 min read',
        category: 'Project Spotlight',
        contentLoader: () => import('../content/blog/fire-and-ice-arena-phoenix.jsx'),
        // Mirrors the visible FAQ section in the article (FAQPage JSON-LD).
        faq: [
            {
                q: 'Who built the outside of the Fire & Ice Arena in Phoenix?',
                a: 'Canyon Building & Design was the general contractor. Canyon State Enterprises built the TPO roof, the weatherproofing, the EIFS, the stucco and stone prep, and the metal coping, soffits and trim.',
            },
            {
                q: 'Where is the Fire & Ice Arena?',
                a: "It's on Bronco Butte Trail in North Phoenix, Arizona, next to a new hotel.",
            },
            {
                q: 'When was the work done?',
                a: 'Canyon State started on the roof in the winter of 2026, finished the EIFS color on September 21, 2026, and finished the metal panels on the front canopy on December 15, 2026.',
            },
            {
                q: 'Does Canyon State work in Phoenix?',
                a: 'Yes. Canyon State is a multi-trade contractor headquartered in Kingman, with crews working across the Phoenix area. We self-perform roofing, EIFS and stucco, heating and air, masonry and metals on commercial remodels and new buildings across Arizona, Nevada, Utah, Colorado and New Mexico.',
            },
        ],
    },
    {
        slug: 'high-desert-hyundai-kingman',
        title: "The New High Desert Hyundai in Kingman Is Done. Here's How We Built It.",
        seoTitle: 'How We Built High Desert Hyundai in Kingman',
        seoDescription:
            "The new High Desert Hyundai on Stockton Hill Road in Kingman is finished. Here's how Canyon State built the EIFS, the roof, the heating and air and more, and how we handled the curveballs.",
        excerpt:
            "The new High Desert Hyundai on Stockton Hill Road in Kingman is done, and our crews built a big part of it. Five trades, one team. Here's how it went, the good parts and the curveballs too.",
        date: '2026-11-17',
        author: 'Canyon State Enterprises',
        heroImage: heroHighDesertHyundai,
        // Optional CSS object-position for the hero crop. Keeps the new showroom and service wing
        // in frame on wide screens, and the glass showroom in view on phones.
        heroPosition: '70% 55%',
        heroImageAlt:
            'Aerial view of the new glass showroom and service wing at High Desert Hyundai on Stockton Hill Road in Kingman, Arizona.',
        readingTime: '6 min read',
        category: 'Project Spotlight',
        contentLoader: () => import('../content/blog/high-desert-hyundai-kingman.jsx'),
        // Mirrors the visible FAQ section in the article (FAQPage JSON-LD).
        faq: [
            {
                q: 'Who built the new High Desert Hyundai in Kingman?',
                a: 'Primak Construction Group was the general contractor. Canyon State Enterprises built the EIFS, the TPO roof, the gutters, the heating and air conditioning, the block walls and the metal flashing and trim.',
            },
            {
                q: 'Where is High Desert Hyundai in Kingman?',
                a: "It's on Stockton Hill Road in Kingman, Arizona, across the street from the dealership's old location.",
            },
            {
                q: 'When was the work finished?',
                a: 'Canyon State worked on the building from April through September 2026, and our work was substantially complete in late September 2026.',
            },
            {
                q: 'Does Canyon State do dealership and commercial remodels?',
                a: 'Yes. Canyon State is a multi-trade contractor headquartered in Kingman. We self-perform roofing, EIFS and stucco, heating and air, masonry and metals on commercial remodels and new buildings across Arizona, Nevada, Utah, Colorado and New Mexico.',
            },
        ],
    },
    {
        slug: 'avid-hotel-kingman-how-we-built-it',
        title: "The New Avid Hotel in Kingman Is Done. Here's How We Built It.",
        seoTitle: 'How We Built the Avid Hotel in Kingman',
        seoDescription:
            "The new Avid hotel in Kingman is finished. Here's how Canyon State built the EIFS, the roof, the heating and air and more, and how we handled the curveballs.",
        excerpt:
            "The new four-story Avid hotel on Hotel Way in Kingman is open, and our crews built a big part of it. Here's how it went, the good parts and the curveballs too.",
        date: '2026-11-11',
        author: 'Canyon State Enterprises',
        heroImage: heroAvidKingman,
        heroImageAlt:
            'Aerial view of the new Avid by IHG hotel in Kingman, Arizona: gray EIFS walls, a red tower with the Avid sign, and a white roof with rooftop units, with mountains behind.',
        readingTime: '4 min read',
        category: 'Project Spotlight',
        contentLoader: () => import('../content/blog/avid-hotel-kingman-how-we-built-it.jsx'),
    },
    {
        slug: 'nextdoor-fave-award-2026-kingman',
        title: 'Kingman Neighbors Named Canyon State a 2026 Nextdoor Fave',
        // Brand-carrying SEO title, so SEO.jsx won't append the suffix again.
        seoTitle: '2026 Nextdoor Fave Award: Kingman General Contractor | Canyon State',
        seoDescription:
            'Canyon State Enterprises was voted a 2026 Nextdoor Fave Award Winner for General Contractor by verified neighbors in Kingman, AZ.',
        excerpt:
            "Kingman neighbors voted Canyon State Enterprises a 2026 Nextdoor Fave Award Winner in the General Contractor category. Here's what the award is, how winners are chosen, and why this one means a lot to us.",
        date: '2026-11-03',
        author: 'Canyon State Enterprises',
        heroImage: heroKingmanHQ,
        heroImageAlt:
            'Canyon State Enterprises headquarters in Kingman, Arizona: a gray stone-panel entry with the Canyon State logo above the front doors under a clear blue sky.',
        readingTime: '4 min read',
        category: 'Company News',
        contentLoader: () => import('../content/blog/nextdoor-fave-award-2026-kingman.jsx'),
        // Mirrors the visible FAQ section in the article (FAQPage JSON-LD).
        faq: [
            {
                q: 'What is the Nextdoor Fave Award?',
                a: 'The Nextdoor Fave Award is an annual recognition for local businesses, chosen by votes from verified Nextdoor neighbors in each community. Businesses cannot apply for it or buy it.',
            },
            {
                q: 'What award did Canyon State Enterprises win?',
                a: 'Canyon State Enterprises was named a 2026 Nextdoor Fave Award Winner in the General Contractor category by neighbors in Kingman, Arizona.',
            },
            {
                q: 'How are Nextdoor Fave winners chosen?',
                a: "Winners are chosen by votes from real, verified Nextdoor members who know the business's work and want others in their community to find it. For 2026, voting ran from September 9 to September 30, 2026.",
            },
            {
                q: 'What does Canyon State do in Kingman?',
                a: 'Canyon State is a multi-trade contractor headquartered in Kingman. We self-perform roofing, stucco and EIFS, HVAC, plumbing, specialty metals, masonry, fencing, seamless gutters, and residential and commercial construction across Mohave County and the Southwest.',
            },
        ],
    },
    {
        slug: 'king-of-the-desert-classic',
        title: 'King of the Desert Classic: A Big Thank-You to Our Partners',
        // Client-supplied SEO title already carries the brand, so SEO.jsx
        // won't append the suffix a second time.
        seoTitle: 'King of the Desert Classic: Partner Appreciation | Canyon State',
        seoDescription:
            "We got together for golf at the King of the Desert Classic to thank our partners. Here's a look at the event and the people we're glad to work with.",
        excerpt:
            "We got together for golf at the King of the Desert Classic to thank our partners. Here's a look at the event and the people we're glad to work with.",
        // Publication date only — the article intentionally states no event date.
        date: '2026-09-18',
        author: 'Canyon State Enterprises',
        heroImage: heroKingOfTheDesert,
        heroImageAlt:
            'A large group poses on a golf green beside a pond, with trees and desert hills in the background.',
        readingTime: '2 min read',
        category: 'Partner Appreciation',
        contentLoader: () => import('../content/blog/king-of-the-desert-classic.jsx'),
        // Full photo set lives on /blog/{slug}/photos (see galleryRoutes below).
        gallery: {
            title: 'King of the Desert Classic Photos',
            subline: 'All {count} photos from the course — the group on the green, the carts, the tee boxes and the swings.',
            seoTitle: 'King of the Desert Classic Photos | Canyon State',
            seoDescription:
                'All 65 photos from the King of the Desert Classic, our partner-appreciation golf outing. A look at the people we are glad to work with.',
            count: 65,
            loader: () => import('../content/blog/king-of-the-desert-classic.gallery.js'),
        },
    },
    {
        slug: 'building-bettys-village-north-opportunity-village',
        title: "Building Betty's Village North: 30 Buildings, 18 Months, and the Most Worthwhile Job We've Done This Year",
        // Concise SEO title/description for <head> meta (the full headline +
        // excerpt above are too long for meta tags). seoTitle keeps the
        // brand suffix room (SEO.jsx appends " | Canyon State Enterprises").
        seoTitle: "Building Betty's Village North",
        seoDescription:
            "Canyon State is the roofing, stucco, and metals contractor on Opportunity Village's Betty's Village North in Las Vegas. The story behind the build.",
        excerpt:
            "We're the roofing, stucco, and metals contractor on the second phase of Opportunity Village's housing community for adults with disabilities. Here's the human story behind it, the construction problems we're solving, and why this one's gotten under our crews' skin.",
        date: '2026-05-21',
        author: 'Canyon State Enterprises',
        heroImage: heroBettysVillage,
        heroImageAlt:
            "Aerial view of Betty's Village North under construction in Las Vegas, with multiple residential buildings, the central clubhouse with its standing-seam waterfall roof, and the Opportunity Village campus taking shape.",
        readingTime: '6 min read',
        category: 'Project Spotlight',
        contentLoader: () => import('../content/blog/building-bettys-village-north-opportunity-village.jsx'),
    },
];

export const getPost = (slug) => posts.find((p) => p.slug === slug) || null;

// Extra routes under a post (currently only photo galleries). Kept as a
// literal array so scripts/prerender.mjs and scripts/generate-sitemap.mjs
// can scrape it without importing this module.
export const galleryRoutes = [
    '/blog/king-of-the-desert-classic/photos',
];
