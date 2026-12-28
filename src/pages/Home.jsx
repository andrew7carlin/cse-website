import Hero from '../components/ui/Hero';
import ScaleStats from '../components/ui/ScaleStats';
import TradeGrid from '../components/ui/TradeGrid';
import PartnersSection from '../components/ui/PartnersSection';
import Accordion from '../components/ui/Accordion';
import ProjectsShowcase from '../components/ui/ProjectsShowcase';
import SafetyStats from '../components/ui/SafetyStats';
import SocialSection from '../components/ui/SocialSection';
import QuoteCTA from '../components/ui/QuoteCTA';
import SEO from '../components/common/SEO';
import { LOBBY_VIDEO_URL, LOBBY_VIDEO_MOBILE_URL, IS_YOUTUBE } from '../constants/media';
import TestimonialsSection from '../components/ui/TestimonialsSection';
import QuickAnswers from '../components/ui/QuickAnswers';

const Home = () => {
    return (
        <div className="home-page">
            <SEO
                title="Multi-Trade Roofing Contractors AZ, NV, UT, CO & NM | Canyon State Enterprises"
                description="Arizona's trusted multi-trade roofing construction company. Roofing, stucco, HVAC, plumbing, masonry and more across Arizona, Nevada, Utah, Colorado, and New Mexico."
                canonical="https://canyonstateaz.com/"
            />
            <Hero
                headline="Construction, Roofing & Repair Experts"
                subheadline="Your trusted construction partner across Arizona, Nevada, Utah, Colorado & New Mexico. Roofing, stucco, HVAC, and more."
                variant="video"
                videoUrl={LOBBY_VIDEO_URL}
                mobileVideoUrl={LOBBY_VIDEO_MOBILE_URL}
                isYouTube={IS_YOUTUBE}
                primaryCtaText="Let's Chat"
            />

            <ScaleStats />

            <TradeGrid />

            <PartnersSection />

            <Accordion />

            <ProjectsShowcase />

            <SafetyStats />

            <TestimonialsSection />

            <QuickAnswers />

            <SocialSection />

            <QuoteCTA />
        </div>
    );
};

export default Home;
