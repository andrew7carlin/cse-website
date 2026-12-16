/**
 * Blog post: How We Built the Outside of the New Fire & Ice Arena in North Phoenix
 *
 * Lazy-loaded via src/data/blog.js → contentLoader. The wrapper
 * (src/pages/BlogPost.jsx) provides the page chrome, hero, and metadata.
 * This file is responsible for the body content only.
 *
 * Source material: the Fire and Ice Arena - PHX job folder in SharePoint
 * (Canyon Building & Design): proposal, job progress sheet and pay sheets,
 * plus the crew's daily logs in Project Platinum (July to December 2026).
 * Photos are the August 2026 drone shots from the brand kit. The owner is
 * left unnamed and there are no dollar figures, same as the Avid and High
 * Desert Hyundai posts. The FAQ below is mirrored in src/data/blog.js (faq)
 * for FAQPage JSON-LD; keep the two in sync.
 */

import { Link } from 'react-router-dom';
import styles from '../../pages/BlogPost.module.css';

// Same assets the featured project page uses, so Vite dedupes them.
import fiaOverhead from '../../assets/portfolio/commercial/Fire and Ice Arena_Phoenix AZ_2.webp';
import fiaFront    from '../../assets/portfolio/commercial/Fire and Ice Arena_Phoenix AZ_3.webp';

const FireAndIceArenaPost = () => (
    <>
        <p className={styles.lead}>
            If you&rsquo;ve been up on Bronco Butte Trail in North Phoenix this year, you&rsquo;ve
            seen it. A huge box of a building in teal, yellow, sky blue and tan, with a hotel
            going up next door. That&rsquo;s the new Fire &amp; Ice Arena, and our crews built
            the outside of it.
        </p>

        <p>
            Our roofers started on it in the winter, and our metal crew put the last panels on
            the front canopy in December 2026. Here&rsquo;s how it went, including the parts that didn&rsquo;t go exactly to
            plan.
        </p>

        <h2>The job</h2>

        <p>
            Canyon Building &amp; Design was the builder. They brought us in for the roof and
            the walls, the two things that keep the Phoenix sun, the monsoon rain and the dust
            outside, and keep an ice rink cold inside.
        </p>

        <p>
            On a lot of jobs, the roof goes to one company, the weatherproofing to another and
            the stucco to a third. Here, it came to one team.
        </p>

        <h2>What we built</h2>

        <ul>
            <li><strong>The roof:</strong> a TPO roof, mechanically fastened over a layer of insulation, with tapered insulation to move water to the drains, plus the flashing at the walls and around every pipe that comes through it.</li>
            <li><strong>The weatherproofing:</strong> a fluid-applied water barrier over the walls, which goes on before the finish and is what actually keeps water out of the building.</li>
            <li><strong>The EIFS:</strong> insulated foam, a mesh base coat and a colored finish coat on the outside walls. That&rsquo;s the teal, yellow, blue and tan you see from the street.</li>
            <li><strong>The stone prep:</strong> foam, metal lath and a scratch coat on the walls that get stone, so the stone has something solid to hang on.</li>
            <li><strong>The metal work:</strong> the coping that caps the tops of the walls, plus metal soffits, soffit vents and the trim that finishes the edges.</li>
        </ul>

        <figure className={styles.figure}>
            <img
                src={fiaOverhead}
                alt="Aerial view of the Fire & Ice Arena in North Phoenix, with teal, light blue and yellow EIFS walls and a large flat roof, and a four-story hotel under construction in the foreground."
                loading="lazy"
                decoding="async"
            />
            <figcaption>
                The arena from above in August, with the hotel next door in front. Our crews
                built the roof, the EIFS walls and the metal coping that caps the parapets.
            </figcaption>
        </figure>

        <h2>Six towers, one Saturday</h2>

        <p>
            The arena has six tower sections that get stone. Before stone can go on, each
            one needs foam, metal lath and a scratch coat. Our crew spent the end of July working
            around the building, corner by corner, getting all six lathed.
        </p>

        <p>
            By the last day of July, five of the six were ready. So we had a crew come in on a
            Saturday and put the scratch coat on all five, and we finished the sixth tower early
            the next week.
        </p>

        <h2>Curveball #1: the ground-floor windows</h2>

        <p>
            In late August, the builder told us their original plan for flashing the bottom of
            the ground-floor windows wasn&rsquo;t going to work. Somebody still had to finish
            those spots so they shed water and looked right.
        </p>

        <p>
            Since our crew was already on the walls, we took it. We finished the bottom of every
            window at grade level in color, and patched the EIFS around the siding at the window
            edges so the walls and the windows tie together.
        </p>

        <h2>Curveball #2: the front canopy</h2>

        <p>
            The front of the arena has a big steel canopy, and our EIFS wraps around it. We
            planned to set scaffolding out front at the end of August, but the canopy
            wasn&rsquo;t ready. The steel was still being welded, and it still needed to be
            painted.
        </p>

        <p>
            So we didn&rsquo;t sit and wait. We worked every wall we could get to, colored the
            stem walls around the building, and went over to the hotel next door to finish
            stucco there. In mid-September the builder gave us the green light to start on the
            canopy before it was painted. We set the foam, rasped it, and got the base coat on,
            even with a rain day pushing it back a day. The scaffolding came down on a Saturday,
            and on September 21 the last of the EIFS color went on the arena.
        </p>

        <p>
            The canopy had one more chapter. Once the steel was ready, our metal crew came back
            in December to finish it: flush wall panels on the face, soffit panels underneath,
            and standing seam on the walls and the roof. The last of it went on December 15.
        </p>

        <figure className={styles.figure}>
            <img
                src={fiaFront}
                alt="Close aerial view of the front of the Fire & Ice Arena in Phoenix, with teal, light blue, dark gray and yellow EIFS walls around the main entrance."
                loading="lazy"
                decoding="async"
            />
            <figcaption>
                The front of the arena in August, before the canopy was ready. The teal, blue
                and yellow walls are insulated EIFS over a weatherproofing layer.
            </figcaption>
        </figure>

        <h2>Why it helps to have one team</h2>

        <p>
            On a building this size, the roof and the walls meet at a lot of corners. The
            coping on top of the wall has to tie into the roof. The weatherproofing has to lap
            under the EIFS. The flashing at the windows has to lap into both. When three
            companies own those three things, every one of those spots is a place where somebody
            can say &ldquo;that&rsquo;s not my part.&rdquo;
        </p>

        <p>
            With one team, our roofers and our stucco crew know what the other one is doing. And
            the builder has one number to call when a plan changes, which on this job it did more
            than once.
        </p>

        <h2>Built for Phoenix weather</h2>

        <p>
            An ice arena in Phoenix has a tough job. Insulated EIFS walls and an insulated roof
            help keep the summer heat outside, so the ice stays ice. The weatherproofing and the
            flashing keep the monsoon out. And the color is mixed right into the finish coat, not painted on.
        </p>

        <h2>Frequently asked questions</h2>

        <h3>Who built the outside of the Fire &amp; Ice Arena in Phoenix?</h3>
        <p>
            Canyon Building &amp; Design was the general contractor. Canyon State Enterprises
            built the TPO roof, the weatherproofing, the EIFS, the stucco and stone prep, and the
            metal coping, soffits and trim.
        </p>

        <h3>Where is the Fire &amp; Ice Arena?</h3>
        <p>
            It&rsquo;s on Bronco Butte Trail in North Phoenix, Arizona, next to a new hotel.
        </p>

        <h3>When was the work done?</h3>
        <p>
            Canyon State started on the roof in the winter of 2026, finished the EIFS color on
            September 21, 2026, and finished the metal panels on the front canopy on December 15, 2026.
        </p>

        <h3>Does Canyon State work in Phoenix?</h3>
        <p>
            Yes. Canyon State is a multi-trade contractor headquartered in Kingman, with crews
            working across the Phoenix area. We self-perform roofing, EIFS and stucco, heating and air, masonry and
            metals on commercial remodels and new buildings across Arizona, Nevada, Utah,
            Colorado and New Mexico.
        </p>

        <h2>Thank you</h2>

        <p>
            A big thank you to Canyon Building &amp; Design for bringing us onto this one and
            trusting us with the outside of the building.
        </p>

        <p>
            And thank you to every one of our crew members who worked on it, from the roofers
            up top in the winter to the stucco crews on the scaffold through a Phoenix summer.
            It looks great, and you should be proud of it.
        </p>

        <p>
            Next time you&rsquo;re in North Phoenix, take a look. That&rsquo;s our work.
        </p>

        <div className={styles.endLinks}>
            <p>
                <strong>See the project gallery:</strong>{' '}
                <Link to="/portfolio/fire-and-ice-arena-phoenix">Fire &amp; Ice Arena on our portfolio</Link>
                <br />
                <strong>See what we self-perform:</strong>{' '}
                <Link to="/services">Our trades</Link>
                <br />
                <strong>Planning a build?</strong>{' '}
                We work across Arizona, Nevada, Utah, Colorado and New Mexico, doing roofing, EIFS
                and stucco, heating and air, block work and more, for arenas, hotels, dealerships,
                offices and retail.{' '}
                <Link to="/contact">Tell us about it</Link>.
            </p>
        </div>

        <div className={styles.thanks}>
            <span className={styles.thanksEyebrow}>Special Thanks</span>
            <p>To Canyon Building &amp; Design for trusting us with the outside of this building.</p>
        </div>

        <p className={styles.signature}>One team. Multiple trades.</p>
    </>
);

export default FireAndIceArenaPost;
