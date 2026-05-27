import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FadeIn from './FadeIn';
import LiveProjectButton from './LiveProjectButton';

interface ProjectData {
  num: string;
  category: string;
  name: string;
  href: string;
  col1Img1: string;
  col1Img2: string;
  col2Img: string;
}

const PROJECTS: ProjectData[] = [
  {
    num: '01',
    category: 'Internship',
    name: 'BIC Insurance',
    href: '#',
    col1Img1: '/img/slideshow/products.png',
    col1Img2: '/img/slideshow/auth.png',
    col2Img: '/img/slideshow/admin.png',
  },
  {
    num: '02',
    category: 'Personal',
    name: 'FitTrack App',
    href: 'https://gym-tracking-123.vercel.app',
    col1Img1: '/img/fittrack/Home.png',
    col1Img2: '/img/fittrack/WeeklyPlan.png',
    col2Img: '/img/fittrack/ProgressTracking1.png',
  },
];

function ProjectCard({
  project,
  index,
  totalCards,
}: {
  project: ProjectData;
  index: number;
  totalCards: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div ref={containerRef} className="h-[85vh]" style={{ top: `${index * 28}px` }}>
      <motion.div
        className="sticky top-24 md:top-32 rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 origin-top"
        style={{ scale }}
      >
        {/* Top row */}
        <div className="flex items-start justify-between mb-4 sm:mb-6 md:mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-10 flex-wrap">
            <span
              className="font-black text-[#D7E2EA] leading-none"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {project.num}
            </span>
            <div>
              <span
                className="block font-light text-[#D7E2EA]/60 uppercase tracking-widest text-xs sm:text-sm"
              >
                {project.category}
              </span>
              <span
                className="block font-medium text-[#D7E2EA] uppercase"
                style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
              >
                {project.name}
              </span>
            </div>
          </div>
          <LiveProjectButton href={project.href} />
        </div>

        {/* Image grid */}
        <div className="flex gap-3 sm:gap-4 md:gap-5">
          {/* Left column (40%) */}
          <div className="w-[40%] flex flex-col gap-3 sm:gap-4 md:gap-5">
            <img
              src={project.col1Img1}
              alt={`${project.name} screenshot 1`}
              className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
              loading="lazy"
            />
            <img
              src={project.col1Img2}
              alt={`${project.name} screenshot 2`}
              className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
              loading="lazy"
            />
          </div>

          {/* Right column (60%) */}
          <div className="w-[60%]">
            <img
              src={project.col2Img}
              alt={`${project.name} screenshot 3`}
              className="w-full h-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 relative z-10 -mt-10 sm:-mt-12 md:-mt-14"
      style={{ borderRadius: '40px 40px 0 0' }}
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Projects
        </h2>
      </FadeIn>

      <div className="max-w-6xl mx-auto">
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.num}
            project={project}
            index={i}
            totalCards={PROJECTS.length}
          />
        ))}
      </div>
    </section>
  );
}
