import FadeIn from './FadeIn';
import { attentionHandlers } from '../avatarAttention';
import { CONTACT } from '../content';
import Terminal from './Terminal';

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-ink px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 min-h-[60vh] flex flex-col items-center justify-center"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="display text-eggshell text-center mb-10 sm:mb-14 md:mb-20"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Say hello
        </h2>
      </FadeIn>

      <FadeIn delay={0.15} y={20}>
        <p
          className="text-eggshell font-light text-center leading-relaxed max-w-[500px] mb-10 sm:mb-14"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
        >
          Have a project in mind or want to collaborate? Let&apos;s connect and build something incredible.
        </p>
      </FadeIn>

      <FadeIn delay={0.25} y={20}>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:gap-x-8">
          <a
            href={`mailto:${CONTACT.email}`}
            {...attentionHandlers}
            className="flex items-center gap-2 min-h-[44px] px-1 text-eggshell font-medium text-sm sm:text-base transition-opacity duration-200 hover:opacity-70"
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            <span>Email</span>
          </a>
          <a
            href={CONTACT.github}
            {...attentionHandlers}
            aria-label="GitHub (opens in a new tab)"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 min-h-[44px] px-1 text-eggshell font-medium text-sm sm:text-base transition-opacity duration-200 hover:opacity-70"
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            <span>GitHub</span>
          </a>
          <a
            href={CONTACT.linkedin}
            {...attentionHandlers}
            aria-label="LinkedIn (opens in a new tab)"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 min-h-[44px] px-1 text-eggshell font-medium text-sm sm:text-base transition-opacity duration-200 hover:opacity-70"
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            <span>LinkedIn</span>
          </a>
        </div>
      </FadeIn>

      <footer className="mt-20 sm:mt-28 flex flex-col items-center gap-2 text-eggshell/60 text-xs sm:text-sm font-light text-center">
        <p>© {new Date().getFullYear()} Pham Nhat Quang. All rights reserved.</p>
        <Terminal />
      </footer>
    </section>
  );
}
