import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import FadeIn from './FadeIn';
import ContactButton from './ContactButton';
import Avatar3D from './Avatar3D';

// "Xin chào" turns into "Hello" on hover (mouse) or tap (touch); screen readers always get the full greeting
function Greeting() {
  const [english, setEnglish] = useState(false);
  const word = english ? 'Hello' : 'Xin chào';

  return (
    <h1
      className="display text-center whitespace-nowrap text-eggshell select-none text-[19vw] sm:text-[17vw] lg:text-[15vw] mt-4 sm:mt-2 md:-mt-2"
    >
      <span className="sr-only">
        <span lang="vi">Xin chào</span>, I&apos;m Quang
      </span>
      {/* Hover target is the word itself, not the full-width heading */}
      <span
        className="inline-block"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setEnglish(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setEnglish(false)}
        onPointerDown={(e) => e.pointerType !== 'mouse' && setEnglish((v) => !v)}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={word}
            aria-hidden="true"
            className="inline-block"
            initial={{ opacity: 0, y: '0.08em' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-0.08em' }}
            transition={{ duration: 0.18 }}
          >
            {word}
          </motion.span>
        </AnimatePresence>
      </span>
    </h1>
  );
}

export default function HeroSection() {
  const slotRef = useRef<HTMLDivElement>(null);

  return (
    <section className="h-screen flex flex-col" style={{ overflowX: 'clip' }}>
      {/* Navbar */}
      <nav aria-label="Primary">
        <FadeIn delay={0} y={-20}>
          <div className="flex justify-between px-6 md:px-10 pt-6 md:pt-8">
            {['About', 'Services', 'Projects', 'Contact'].map((label) => (
              <a
                key={label}
                href={`#${label.toLowerCase()}`}
                className="py-2 text-eggshell font-medium text-sm md:text-lg lg:text-[1.3rem] transition-opacity duration-200 hover:opacity-70"
              >
                {label}
              </a>
            ))}
          </div>
        </FadeIn>
      </nav>

      {/* Main hero area */}
      <div className="flex-1 flex flex-col justify-between relative">
        <FadeIn delay={0.15} y={40} className="overflow-hidden">
          <Greeting />
        </FadeIn>

        {/* Empty box the avatar overlay tracks (centered on mobile, anchored to bottom on desktop) */}
        <div
          ref={slotRef}
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 w-[320px] sm:w-[400px] md:w-[480px] lg:w-[560px] aspect-square pointer-events-none"
        />
        <Avatar3D slotRef={slotRef} />

        {/* Bottom bar */}
        <div className="flex justify-between items-end gap-6 pb-7 sm:pb-8 md:pb-10 px-6 md:px-10 relative z-20">
          <FadeIn delay={0.35} y={20}>
            <p
              className="text-eggshell font-light leading-snug max-w-[170px] sm:max-w-[230px] md:max-w-[280px]"
              style={{ fontSize: 'clamp(0.875rem, 1.3vw, 1.4rem)' }}
            >
              I&apos;m Quang, a software engineer who builds reliable, well-crafted web apps.
            </p>
          </FadeIn>

          <FadeIn delay={0.5} y={20}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
