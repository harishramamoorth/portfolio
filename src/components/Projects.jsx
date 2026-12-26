import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, FileText, X } from 'lucide-react';
import ProjectStage from './ProjectStage';

const GH = 'https://github.com/harishramamoorth';
const p = (title, year, category, image, live, github, stars, tech, desc, caseStudy) =>
  ({ title, year, category, image, live, github, stars, tech, desc, caseStudy });

const projects = [
  p('FinTax AI Agent', 2026, 'AI FinTech • SaaS', '/project/fintax.jpg', 'https://fintax-phi.vercel.app', '#', 5,
    ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Managed LLM APIs'],
    'Developed an automated bookkeeping and accounting platform using Next.js 14, TypeScript, Tailwind CSS, PostgreSQL, and managed LLM APIs to extract structured financial entries from scanned receipts and bank statements mapped to the SKR 03 chart of accounts. Automated compliant DATEV EXTF Format 700 CSV exports across role-specific client, staff, and admin portals with streamlined upload queues, validation checks, and human-in-the-loop review workflows.'),
  p('StaffIn', 2025, 'HRMS • Multi-Tenant SaaS', '/project/staffin.png', 'https://staffin.online/', `${GH}/Workemployee.git`, 5,
    ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Hostinger'],
    'Developed a multi-tenant HRMS SaaS platform using React.js, Node.js, Express.js, and MongoDB for employee, attendance, payroll, task, leave, and notification management. Implemented role-based authentication, RESTful APIs, responsive analytics dashboards, real-time employee tracking, and streamlined admin/staff approval workflows.',
    '/Worksample/Harish-Staffin-WorkSample.pdf'),
  p('MRG Investor Platform', 2025, 'FinTech • Investment', '/project/Investor.png', 'https://investor.mrgengg.com/investors', `${GH}/Investment-management.git`, 5,
    ['React.js', 'Node.js', 'MongoDB', 'Render'],
    'Engineered a live investor portfolio web application automating investment purchases, profit sharing, and yearly return calculations. Built complex backend financial logic to compute and distribute real-time ROI metrics to investors via secure RESTful APIs, automated statements, and responsive dashboards.'),
  p('Business Building Company', 2025, 'Networking • SaaS', '/project/binzux.jpg', 'https://www.businessbuilding.co.in/', `${GH}/Biznex.1.git`, 4,
    ['React.js', 'Node.js', 'MongoDB', 'Express'],
    'Built a modern business networking and collaboration platform that connects professionals, founders, and companies seamlessly. Designed with a full-stack React.js and Node.js architecture featuring real-time interactions, member directories, and scalable MongoDB data modeling.',
    '/Worksample/Harish_BBC_WorkSample.pdf'),
  p('E-Commerce Bookstore', 2025, 'E-Commerce • AWS', '/project/ecommer-bookstore.jpg', 'https://iftchennai.in/', `${GH}/E-commerce-Bookstore.git`, 5,
    ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'AWS(S3)'],
    'Developed a full-stack e-commerce platform from scratch enabling users to browse and purchase physical books, e-books, and audiobooks with cart, checkout, and order management. Built responsive UI components, RESTful APIs, JWT authentication, and deployed media assets on AWS S3.',
    '/Worksample/Harish_E-commerce-WorkSample.pdf'),
  p('FireSafety E-commerce', 2024, 'E-Commerce • Web App', '/project/firesafety.png', 'https://fire-safety-rosy.vercel.app/projects', `${GH}/fire-safety-project.git`, 4.5,
    ['React', 'Node.js', 'MongoDB', 'Tailwind'],
    'Created a full-featured e-commerce platform for fire safety equipment featuring categorized product catalogs, educational safety resources, and interactive equipment analysis tools. Built with React, Node.js, MongoDB, and Tailwind CSS for fast, responsive browsing across desktop and mobile.',),
  p('Logistics Smart Platform', 2023, 'Logistics • Real-Time', '/project/logistic.png', 'https://logistic-delta-ecru.vercel.app', `${GH}/Logistics-Smart-Platform.git`, 4.5,
    ['React', 'Express', 'PostgreSQL', 'Leaflet'],
    'Engineered a real-time logistics management platform supporting live truck tracking, intelligent load matching, route optimization, and transparent shipment status updates. Powered by React, Express, PostgreSQL, and Leaflet interactive maps for dispatchers and fleet operators.'),
  p('Online Car Accessories', 2022, 'E-Commerce • Python', '/project/car.png', '#', `${GH}?tab=repositories`, 'In Progress',
    ['Python', 'MySQL', 'HTML/CSS', 'JS'],
    'Built a full-featured e-commerce portal for automotive accessories with dynamic product management, customer reviews, secure checkout flows, and dedicated customer support tools. Backed by Python and MySQL with a clean, responsive HTML/CSS and JavaScript frontend.'),
];

// Full-width, finger-sized buttons on phones; compact pills from 640px up
const LinkButton = ({ href, icon: Icon, label }) =>
  href && href !== '#' ? (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full border border-slate-300 px-3 text-xs hover:bg-[#1f35c4] hover:text-white sm:min-h-0 sm:flex-none sm:py-2 md:px-4 md:text-sm">
      <Icon size={15} /> {label}
    </a>
  ) : null;

const Tags = ({ items }) => (
  <div className="flex flex-wrap gap-1 font-sans">
    {items.map((t) => (
      <span key={t} className="rounded-full border border-slate-200 bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700">
        {t}
      </span>
    ))}
  </div>
);

const Projects = () => {
  const [open, setOpen] = useState(null);
  const [showStage, setShowStage] = useState(true);
  const gridRef = useRef(null);
  const stageWrapRef = useRef(null);

  // Escape closes the popup, and the page behind it stays still
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(null);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => {
    const el = gridRef.current;
    if (!el || !showStage) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          setShowStage(false);
          setTimeout(() => {
            gridRef.current?.scrollIntoView({ behavior: 'instant', block: 'start' });
          }, 0);
        }
      },
      // based on position, so it still fires when the list is very tall on phones
      { rootMargin: '0px 0px -10% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [showStage]);

  return (
    <section id="projects" className="bg-[#2a3fa8] font-['Instrument_Serif',serif]">
      <style>{"@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap');"}</style>
      {showStage && (
        <div ref={stageWrapRef}>
          <ProjectStage projects={projects} onOpen={setOpen} />
        </div>
      )}

      <div ref={gridRef} id="projects-grid" className="mx-auto max-w-6xl px-3 py-10 sm:px-4 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-6 text-center text-white sm:mb-10"
        >
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
            PROJECTS
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Selected work, 2022–2026
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:gap-5 lg:grid-cols-4">
          {projects.map((project, idx) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (idx % 4) * 0.06 }}
              className="flex min-w-0 flex-col rounded-2xl bg-white p-3 text-[#14141c] shadow-lg"
            >
              {/* Phones: thumbnail beside the title. Larger screens: image on top */}
              <button type="button" onClick={() => setOpen(project)}
                className="group flex items-center gap-3 text-left sm:flex-col sm:items-stretch sm:gap-2">
                <img src={project.image} alt={project.title} loading="lazy"
                  className="h-24 w-24 shrink-0 rounded-lg bg-slate-300 object-cover shadow-md transition-transform duration-300 group-hover:scale-[1.02] sm:h-36 sm:w-full" />
                <span className="min-w-0">
                  <span className="block text-xl font-bold leading-tight md:text-lg">{project.title}</span>
                  <span className="mt-1 block font-sans text-[11px] font-medium text-slate-500">{project.category}</span>
                </span>
              </button>
              <p className="my-2 line-clamp-2 font-sans text-xs leading-relaxed text-slate-600 sm:text-[11px]">{project.desc}</p>
              <Tags items={project.tech.slice(0, 3)} />
              <div className="mt-auto pt-3">
                <div className="flex gap-1.5 border-t border-slate-100 pt-2 font-sans sm:flex-wrap">
                  <LinkButton href={project.live} icon={ArrowUpRight} label="Live" />
                  <LinkButton href={project.github} icon={Github} label="Code" />
                  <LinkButton href={project.caseStudy} icon={FileText} label="PDF" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {open && createPortal(
        // Phones: bottom sheet that scrolls. Larger screens: centred window
        <div onClick={() => setOpen(null)} className="fixed inset-0 z-[9999] flex items-end justify-center bg-black/80 backdrop-blur-md sm:items-center sm:p-4">
          <div role="dialog" aria-modal="true" aria-label={open.title} onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-xl overflow-y-auto overscroll-contain rounded-t-2xl bg-white p-4 pb-8 text-[#14141c] shadow-2xl sm:rounded-2xl sm:p-6">
            <div className="sticky top-0 z-10 h-0 text-right">
              <button type="button" onClick={() => setOpen(null)} aria-label="Close"
                className="m-2 rounded-full bg-white/95 p-3 text-slate-700 shadow hover:bg-slate-100">
                <X size={18} />
              </button>
            </div>
            <img src={open.image} alt={open.title}
              className="h-40 w-full rounded-xl bg-slate-200 object-cover sm:h-48" />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-sans text-xs text-slate-500">
              <span>{open.year} • {open.category}</span>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 font-semibold text-amber-700">
                ★ {open.stars}
              </span>
            </div>
            <h4 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">{open.title}</h4>
            <p className="my-3 font-sans text-sm leading-relaxed text-slate-600">{open.desc}</p>
            <Tags items={open.tech} />
            <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3 font-sans">
              <LinkButton href={open.live} icon={ArrowUpRight} label="View project" />
              <LinkButton href={open.github} icon={Github} label="GitHub" />
              <LinkButton href={open.caseStudy} icon={FileText} label="Case study" />
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
};

export default Projects;
