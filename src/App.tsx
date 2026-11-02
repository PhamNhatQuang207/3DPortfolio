import { MotionConfig } from 'framer-motion';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';

export default function App() {
  return (
    // reducedMotion="user": FadeIn slides become plain fades when the OS asks for less motion
    <MotionConfig reducedMotion="user">
      <main className="bg-ink" style={{ overflowX: 'clip' }}>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </MotionConfig>
  );
}
