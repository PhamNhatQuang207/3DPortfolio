import { useRef } from 'react';
import FadeIn from './FadeIn';
import AnimatedText from './AnimatedText';
import ContactButton from './ContactButton';
import AboutDecor from './AboutDecor';

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="min-h-screen flex items-center justify-center px-5 sm:px-8 md:px-10 py-20 relative bg-ink"
    >
      <AboutDecor sectionRef={sectionRef} />

      <div className="relative flex flex-col items-center">
        {/* Heading */}
        <FadeIn delay={0} y={40}>
          <h2
            className="display text-eggshell text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            About me
          </h2>
        </FadeIn>

        {/* Animated text */}
        {/* Size scales with viewport; width is in em so the line length stays ~60 chars at any size */}
        <div className="mt-10 sm:mt-14 md:mt-16" style={{ fontSize: 'clamp(1.125rem, 0.6rem + 1.25vw, 2.25rem)' }}>
          <AnimatedText
            text="With a strong foundation in full-stack development, I focus on building reliable web applications with clean architecture. From crafting responsive frontends with Angular and React to designing robust backends with ASP.NET and Node.js, I enjoy turning complex requirements into elegant solutions. Let's build something incredible together!"
            className="text-eggshell font-medium text-center leading-relaxed max-w-[30em] text-balance"
          />
        </div>

        {/* Contact button */}
        <div className="mt-16 sm:mt-20 md:mt-24">
          <FadeIn delay={0.2} y={20}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
