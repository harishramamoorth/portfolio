import { useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { Calendar, CheckCircle2, RotateCw } from 'lucide-react';

const experiences = [
  {
    role: 'MERN Stack Developer',
    company: 'MRG Engineering Company',
    logo: '/experience/Mrg1.png',
    duration: '1 year',
    about: 'An engineering company where I built and deployed internal and client-facing web applications.',
    period: 'August 2025 – August 2026',
    current: true,
    tint: 'bg-slate-800',
    desc: 'Developed and deployed full-stack web applications using React.js, Node.js, Express.js, MongoDB, and AWS EC2, implementing responsive dashboards, secure authentication, REST APIs, database workflows, and production deployments.',
    highlights: ['Full-stack web apps using MERN & AWS EC2', 'Responsive dashboards, REST APIs & database workflows', 'Secure authentication & production deployments'],
  },
  {
    role: 'React.js Developer Intern',
    company: 'SSS Smart Tech',
    logo: '/experience/SSS smart teach.png',
    duration: '3 months',
    about: 'A technology company where I worked on service management and recruitment tracking products.',
    period: 'May 2025 – Jul 2025',
    tint: 'bg-violet-100',
    desc: 'Developed frontend web applications using React.js for two major projects: a Service Request Management tool and a Recruitment & Opportunity Tracking System. Built responsive user interfaces and implemented real-time features for seamless user experiences.',
    highlights: ['Service Request Management tool', 'Recruitment & Opportunity Tracking System', 'Responsive user interfaces & real-time features'],
  },
  {
    role: 'Web Development Intern',
    company: 'GAO Tek Inc.',
    logo: '/experience/GAO.png',
    duration: '3 months',
    about: 'A technology supplier with offices in New York and Toronto, offering IoT and testing equipment.',
    period: 'Jan 2025 – Mar 2025',
    tint: 'bg-amber-100',
    desc: 'Developed and maintained websites using WordPress, including theme customization, plugin integration, and content updates.',
    highlights: ['WordPress development', 'Theme & Plugin customization', 'Content management'],
  },
];

// Pure CSS sway runs smoothly without any JavaScript per frame
const css = `
@keyframes sway { from { transform: rotate(-1.8deg); } to { transform: rotate(1.8deg); } }
.hang { transform-origin: 50% 0; animation: sway 3.6s ease-in-out infinite alternate; }
.face { grid-area: 1 / 1; backface-visibility: hidden; -webkit-backface-visibility: hidden; }
@media (prefers-reduced-motion: reduce) { .hang { animation: none; } }
`;

const Card = ({ exp, index }) => {
  const [flipped, setFlipped] = useState(false);
  const hover = (value) => (e) => e.pointerType === 'mouse' && setFlipped(value);

  return (
    <motion.div
      initial={{ opacity: 0, y: -40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: 'spring', stiffness: 120, damping: 12, delay: index * 0.12 }}
      className={`mx-auto w-full max-w-[340px] `}
    >
      <div className="hang" style={{ animationDelay: `${index * -1.3}s` }}>
        {/* thread and clip */}
        <div className={`mx-auto w-px bg-slate-300 ${index === 1 ? 'h-8 lg:h-12' : 'h-8'}`} />
        <div className="relative z-10 mx-auto -mb-2 h-5 w-3 rounded-sm border border-slate-400 bg-slate-100" />

        <div
          role="button"
          tabIndex={0}
          aria-pressed={flipped}
          aria-label={`${exp.role} at ${exp.company}. Flip for details`}
          onPointerEnter={hover(true)}
          onPointerLeave={hover(false)}
          onClick={(e) => e.nativeEvent.pointerType !== 'mouse' && setFlipped((f) => !f)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setFlipped((f) => !f);
            }
          }}
          className="cursor-pointer rounded-2xl outline-none [perspective:1200px] focus-visible:ring-2 focus-visible:ring-violet-500"
        >
          <motion.div
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="grid [transform-style:preserve-3d]"
          >
            {/* Front */}
            <div className="face flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className={`flex h-14 w-24 shrink-0 items-center justify-center rounded-lg p-2 ${exp.tint}`}>
                  <img src={exp.logo} alt="" className="max-h-full max-w-full object-contain" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold leading-tight">{exp.company}</h3>
                  <p className="text-xs text-slate-500">{exp.role}</p>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-violet-50 p-3">
                <p className="flex items-center justify-between gap-2">
                  <span className="text-lg font-semibold text-violet-700">{exp.duration}</span>
                  {exp.current && <span className="text-[10px] font-bold text-violet-600">CURRENT ROLE</span>}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                  <Calendar size={12} /> {exp.period}
                </p>
              </div>

              <p className="mt-4 text-[11px] font-bold uppercase tracking-widest text-slate-400">About the company</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{exp.about}</p>
              <p className="mt-auto flex pt-4 items-center justify-between text-xs text-slate-600">
                View details <RotateCw size={16} />
              </p>
            </div>

            {/* Back */}
            <div className="face rounded-2xl border border-white p-5 shadow-xl [transform:rotateY(180deg)] bg-[linear-gradient(135deg,#fbd5e8,#e3f4e4_35%,#d5ecfb_65%,#e4d7fb)]">
              <h3 className="font-semibold leading-tight">{exp.role}</h3>
              <p className="mb-3 text-sm text-slate-600">{exp.company}</p>
              <p className="text-xs leading-relaxed text-slate-700">{exp.desc}</p>
              <ul className="mt-3 space-y-1.5 border-t border-slate-900/10 pt-3">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex gap-2 text-xs">
                    <CheckCircle2 size={14} className="shrink-0 text-violet-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

const Experience = () => (
  <MotionConfig reducedMotion="user">
    <section id="experience" className="overflow-hidden bg-white py-20 text-slate-900">
      <style>{css}</style>
      <div className="container-custom px-4">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-4xl font-semibold leading-none tracking-tight sm:text-5xl">
            Professional
            <span className="block text-violet-400">experience.</span>
          </h2>
          <p className="max-w-xs text-sm text-slate-500">Hover over or tap a card to see the work behind each role.</p>
        </div>

        <div className="relative">
          {/* the string */}
          <svg aria-hidden="true" viewBox="0 0 100 10" preserveAspectRatio="none" className="absolute inset-x-0 top-0 hidden h-3 w-full lg:block">
            <path d="M0 1 Q50 12 100 1" fill="none" stroke="#cbd5e1" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="grid gap-6 lg:grid-cols-3 lg:gap-8 lg:pt-2">
            {experiences.map((exp, i) => (
              <Card key={exp.company} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  </MotionConfig>
);

export default Experience;
