import FadeIn from './FadeIn';

const SERVICES = [
  {
    num: '01',
    name: 'Full-Stack Development',
    desc: 'End-to-end web applications built with modern frameworks — from responsive Angular and React frontends to robust ASP.NET and Node.js backends, including an e-commerce platform built on the Medusa framework.',
  },
  {
    num: '02',
    name: 'API Design & Architecture',
    desc: 'Designing scalable, secure RESTful APIs with JWT authentication, rate limiting, and clean architecture patterns, with a foundational understanding of microservice architecture.',
  },
  {
    num: '03',
    name: 'Database Engineering',
    desc: 'Schema design, query optimization, and data modeling across MSSQL, PostgreSQL, MongoDB, and MySQL — ensuring performance and data integrity at scale.',
  },
  {
    num: '04',
    name: 'Cloud & DevOps',
    desc: 'Containerized deployments with Docker and basic Kubernetes, CI/CD pipelines, Infrastructure as Code, a solid understanding of AWS, and hands-on experience deploying to PaaS platforms such as Vercel, DigitalOcean, and Railway.',
  },
  {
    num: '05',
    name: 'UI/UX Implementation',
    desc: 'Translating designs into pixel-perfect, animated interfaces with attention to typography, motion, accessibility, and responsive behavior across devices.',
  },
  {
    num: '06',
    name: 'Client Collaboration',
    desc: 'Experience working directly with customers in Europe — clarifying requirements, communicating progress across time zones, and delivering features that match business goals.',
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-white px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
      style={{ borderRadius: '40px 40px 0 0' }}
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.num} delay={i * 0.1} y={20}>
            <div
              className="flex items-start gap-6 sm:gap-8 md:gap-12 py-8 sm:py-10 md:py-12"
              style={{ borderBottom: '1px solid rgba(12, 12, 12, 0.15)' }}
            >
              <span
                aria-hidden="true"
                className="font-black text-[#0C0C0C] flex-shrink-0 leading-none"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {service.num}
              </span>
              <div className="flex flex-col justify-center pt-2 sm:pt-4">
                <h3
                  className="font-medium uppercase text-[#0C0C0C]"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.name}
                </h3>
                <p
                  className="font-light leading-relaxed max-w-2xl text-[#0C0C0C] opacity-60 mt-2"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {service.desc}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
