import { useEffect, useRef } from 'react';
import { animate, motion, MotionConfig, useInView } from 'framer-motion';
import { Code2, Cpu, Monitor, UploadCloud, Box, Cloud, Users, Heart, MapPin, ArrowRight } from 'lucide-react';

const services = [
  { title: 'Full-Stack SaaS', Icon: Code2, tags: ['React', 'Node.js', 'MongoDB'], desc: 'End-to-end multi-tenant web applications built with Next.js, React, Node.js and MongoDB.' },
  { title: 'AI & Automation', Icon: Cpu, tags: ['LLM', 'AI Agents', 'Automation'], desc: 'LLM-powered document extraction, automated workflows and intelligent business agents.' },
  { title: 'UI/UX & Frontend', Icon: Monitor, tags: ['Tailwind', 'Framer Motion', 'UI/UX'], desc: 'Responsive, high-performance interfaces with Tailwind CSS and Framer Motion.' },
  { title: 'Cloud & Deployment', Icon: UploadCloud, tags: ['AWS', 'Vercel', 'CI/CD'], desc: 'Production-ready apps with AWS, authentication and CI/CD deployments.' },
];

const stats = [
  { value: 8, suffix: '+', label: 'Featured Projects', Icon: Box },
  { value: 5, suffix: '+', label: 'Live Deployed Apps', Icon: Cloud },
  { value: 20, suffix: '+', label: 'Core Technologies', Icon: Users },
  { value: 3, suffix: '', label: 'Industry Roles', Icon: Heart },
];

const RESUME = {
  href: '/Harish_R_Full_Stack_Developer_Resume%20.pdf',
  download: 'Harish_R_Full_Stack_Developer_Resume.pdf',
};

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

// Writes straight to the DOM, so counting causes no re-renders
const Counter = ({ value, suffix }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return undefined;
    const controls = animate(0, value, {
      duration: 1.6,
      onUpdate: (v) => { ref.current.textContent = `${Math.round(v)}${suffix}`; },
    });
    return () => controls.stop();
  }, [inView, value, suffix]);
  return <span ref={ref}>0{suffix}</span>;
};

const Pill = ({ children }) => (
  <span className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-slate-100 px-4 py-1.5 text-sm font-semibold text-slate-700">
    <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
    {children}
  </span>
);

const About = () => (
  <MotionConfig reducedMotion="user">
    <section id="about" className="relative overflow-hidden bg-[#FCFBFA] pt-10 text-slate-950 md:pt-20">
      <style>{"@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600&display=swap');"}</style>

      <div className="mx-auto w-full max-w-7xl px-5">
        {/* Services */}
        <motion.div {...reveal()} className="mb-6 text-center md:mb-10">
          <Pill>What I Do</Pill>
          <h2 className="mt-3 font-display text-3xl font-black uppercase tracking-tight sm:text-5xl">
            I can help <span className="text-orange-500">you</span> with
          </h2>
        </motion.div>

        <div className="relative z-10 -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-4 pt-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:p-0 lg:grid-cols-4">
          {services.map(({ title, Icon, tags, desc }, i) => (
            <motion.article key={title} {...reveal(i * 0.1)} whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className="group relative w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl border border-slate-200 bg-white/80 p-5 sm:w-auto sm:p-6 shadow-lg shadow-slate-900/5">
              <div className="mb-3 flex items-start justify-between">
                <span className="text-4xl font-bold text-slate-300">0{i + 1}</span>
                <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-orange-500 transition-all duration-300 group-hover:rotate-6 group-hover:bg-orange-500 group-hover:text-white">
                  <Icon size={28} />
                </span>
              </div>
              <h3 className="mb-2 text-lg font-bold">{title}</h3>
              <p className="mb-4 min-h-[72px] text-sm leading-6 text-slate-500">{desc}</p>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700">{tag}</span>
                ))}
              </div>
              <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gradient-to-r from-orange-500 to-amber-300" />
            </motion.article>
          ))}
        </div>

        <p aria-hidden="true" className="text-center text-xs text-slate-400 sm:hidden">Swipe to see more →</p>

        {/* About me */}
        <div className="mt-8 grid items-end gap-2 md:mt-12 lg:grid-cols-2 lg:gap-8">
          <motion.div {...reveal()} className="pb-4 lg:pb-16">
            <Pill>About Me</Pill>
            <h2 className="mt-5 font-display text-[clamp(2rem,10vw,2.6rem)] font-black uppercase leading-[0.95] tracking-tight sm:text-6xl">
              Turning my vision
              <span className="block">into <span className="text-orange-500">reality.</span></span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-6 sm:text-base sm:leading-7 text-slate-600">
              Crafting bespoke, production-grade software solutions for every project I work on, from
              AI-powered accounting to multi-tenant SaaS.
            </p>

            <div className="mt-5 grid max-w-lg grid-cols-2 gap-2 sm:mt-7 sm:gap-3">
              {stats.map(({ value, suffix, label, Icon }) => (
                <motion.div key={label} whileHover={{ y: -4 }}
                  className="flex min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-white p-3 sm:gap-3 shadow-sm sm:p-4">
                  <Icon className="h-6 w-6 shrink-0 text-orange-500 sm:h-[30px] sm:w-[30px]" />
                  <div className="min-w-0">
                    <p className="text-2xl font-black sm:text-3xl"><Counter value={value} suffix={suffix} /></p>
                    <p className="text-xs text-slate-500">{label}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <a href="#contact"
              className="group mt-5 flex w-full items-center justify-between gap-4 rounded-full bg-slate-950 py-2 pl-6 sm:mt-8 sm:inline-flex sm:w-auto pr-2 text-sm font-bold text-white transition-transform hover:-translate-y-1">
              Let’s Build Together
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 transition-transform group-hover:translate-x-1">
                <ArrowRight size={18} />
              </span>
            </a>
            {/* Phones: resume button sits here, so nothing covers the portrait */}
            <a {...RESUME} className="mt-3 flex min-h-[52px] items-center justify-center rounded-full border border-orange-500 text-sm font-bold text-orange-600 sm:hidden">
              Download Resume
            </a>
          </motion.div>

          {/* Portrait */}
          <div className="relative h-[400px] sm:h-[620px]">
            <motion.div aria-hidden="true" initial={{ opacity: 0, x: 80 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8 }}
              className="absolute bottom-6 left-[14%] right-[10%] top-[10%]">
              <div className="h-full w-full -skew-x-[14deg] rounded-[2.5rem] bg-gradient-to-br from-amber-300 via-orange-500 to-orange-300 shadow-2xl shadow-orange-500/20" />
            </motion.div>

            <motion.img src="/about-harish.png" alt="Harish R, Full-Stack Developer"
              initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 }}
              className="absolute inset-0 h-full w-full object-contain object-bottom" />

            <div className="absolute bottom-6 left-0 -rotate-6 rounded-lg bg-white/80 px-2 py-1 sm:bottom-auto sm:top-[46%] sm:bg-transparent sm:p-0">
              <p className="font-['Caveat',cursive] text-3xl sm:text-5xl">Harish R.</p>
              <svg viewBox="0 0 120 20" className="h-4 w-28" aria-hidden="true">
                <motion.path d="M2 17 Q55 2 118 4" fill="none" stroke="#f97316" strokeWidth="3" strokeLinecap="round"
                  initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.6 }} />
              </svg>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] sm:text-xs">Full-Stack<br />Developer</p>
            </div>

            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute right-0 top-0 flex items-center gap-2 rounded-2xl border border-slate-100 bg-white/95 px-3 py-2 shadow-xl sm:top-[18%] sm:gap-3 sm:px-4 sm:py-3">
              <MapPin className="h-4 w-4 text-orange-500 sm:h-6 sm:w-6" />
              <div>
                <p className="flex items-center gap-2 text-xs font-bold sm:text-base">
                  Dubai, UAE <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                </p>
                <p className="text-[10px] text-slate-600 sm:text-xs">Available for Work</p>
                <a {...RESUME}
                  className="mt-2 hidden items-center gap-1.5 rounded-full bg-orange-500 px-3 py-1 text-[11px] font-bold text-white transition-colors hover:bg-orange-600 sm:inline-flex">
                  Download Resume
                </a>
              </div>
            </motion.div>

            <p className="absolute bottom-6 right-0 hidden rounded-lg border-b-2 border-orange-500 bg-white/80 px-3 py-2 text-sm text-slate-700 sm:block">
              Design with purpose.<br />Build with passion.
            </p>
          </div>
        </div>
      </div>
    </section>
  </MotionConfig>
);

export default About;
