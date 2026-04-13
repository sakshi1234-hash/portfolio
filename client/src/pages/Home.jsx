import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import PublicationsSection from '../components/sections/PublicationsSection';
import SkillsSection from '../components/sections/SkillsSection';
import ContactSection from '../components/sections/ContactSection';

const Home = () => {
    return (
        <div className="w-full flex flex-col md:items-center md:justify-center overflow-hidden">
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <ExperienceSection />
            <PublicationsSection />
            <ContactSection />
        </div>
    );
};

export default Home;
