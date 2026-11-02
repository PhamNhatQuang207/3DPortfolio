import FadeIn from './FadeIn';

const SERVICES = [
  {
    name: 'Full-stack development',
    desc: 'End-to-end web applications built with modern frameworks — from responsive Angular and React frontends to robust ASP.NET and Node.js backends, including an e-commerce platform built on the Medusa framework.',
  },
  {
    name: 'API design & architecture',
    desc: 'Designing scalable, secure RESTful APIs with JWT authentication, rate limiting, and clean architecture patterns, with a foundational understanding of microservice architecture.',
  },
  {
    name: 'Database engineering',
    desc: 'Schema design, query optimization, and data modeling across MSSQL, PostgreSQL, MongoDB, and MySQL — ensuring performance and data integrity at scale.',
  },
  {
    name: 'Cloud & DevOps',
    desc: 'Containerized deployments with Docker and basic Kubernetes, CI/CD pipelines, Infrastructure as Code, a solid understanding of AWS, and hands-on experience deploying to PaaS platforms such as Vercel, DigitalOcean, and Railway.',
  },
  {
    name: 'UI/UX implementation',
    desc: 'Translating designs into pixel-perfect, animated interfaces with attention to typography, motion, accessibility, and responsive behavior across devices.',
  },
  {
    name: 'Client collaboration',
    desc: 'Experience working directly with customers in Europe — clarifying requirements, communicating progress across time zones, and delivering features that match business goals.',
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="fabric text-eggshell px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
      style={{ borderRadius: '40px 40px 0 0' }}
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="display text-center mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      {/* Services aren't a sequence, so no numbering: name and description side by side on wide screens */}
      <ul className="max-w-6xl mx-auto">
        {SERVICES.map((service, i) => (
          <li key={service.name} className="border-t border-eggshell/30 last:border-b">
            <FadeIn delay={i * 0.06} y={20}>
              <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-3 md:gap-12 py-8 sm:py-10 md:py-12">
                <h3
                  className="font-bold tracking-tight leading-tight"
                  style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.6rem)' }}
                >
                  {service.name}
                </h3>
                <p
                  className="font-light leading-relaxed max-w-[60ch] md:pt-2"
                  style={{ fontSize: 'clamp(1rem, 1.3vw, 1.2rem)' }}
                >
                  {service.desc}
                </p>
              </div>
            </FadeIn>
          </li>
        ))}
      </ul>
    </section>
  );
}
