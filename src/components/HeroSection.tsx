import FadeIn from './FadeIn';
import ContactButton from './ContactButton';
import Magnet from './Magnet';
import Avatar3D from './Avatar3D';

export default function HeroSection() {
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
                className="py-2 text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
              >
                {label}
              </a>
            ))}
          </div>
        </FadeIn>
      </nav>

      {/* Main hero area */}
      <div className="flex-1 flex flex-col justify-between relative">
        {/* Hero heading */}
        <FadeIn delay={0.15} y={40} className="overflow-hidden">
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[10vw] sm:text-[11vw] md:text-[12vw] lg:text-[13vw] mt-6 sm:mt-4 md:-mt-5 text-center">
            Hi, i&apos;m quang
          </h1>
        </FadeIn>

        {/* Portrait (centered horizontally, anchored to bottom on desktop) */}
        <div className="absolute left-1/2 -translate-x-1/2 z-10 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 w-[320px] sm:w-[400px] md:w-[480px] lg:w-[560px] pointer-events-auto">
          <FadeIn delay={0.6} y={30}>
            <Magnet
              padding={150}
              strength={3}
              activeTransition="transform 0.3s ease-out"
              inactiveTransition="transform 0.6s ease-in-out"
            >
              <Avatar3D />
            </Magnet>
          </FadeIn>
        </div>

        {/* Bottom bar */}
        <div className="flex justify-between items-end pb-7 sm:pb-8 md:pb-10 px-6 md:px-10 relative z-20">
          <FadeIn delay={0.35} y={20}>
            <p
              className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
              style={{ fontSize: 'clamp(0.875rem, 1.4vw, 1.5rem)' }}
            >
              a software engineer driven by crafting elegant and impactful applications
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
