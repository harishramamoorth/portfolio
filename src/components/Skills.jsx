import { useRef } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { Cpu, Network } from 'lucide-react';

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';
const icon = (folder, file = `${folder}-original`) => `${DEVICON}/${folder}/${file}.svg`;

// [name, logo URL or icon component]
const skills = [
  ['React.js', icon('react')],
  ['Next.js', icon('nextjs')],
  ['TypeScript', icon('typescript')],
  ['Node.js', icon('nodejs')],
  ['Express.js', icon('express')],
  ['JWT', 'https://jwt.io/img/pic_logo.svg'],
  ['Python', icon('python')],
  ['Django', icon('django', 'django-plain')],
  ['MongoDB', icon('mongodb')],
  ['PostgreSQL', icon('postgresql')],
  ['MySQL', icon('mysql')],
  ['HTML5', icon('html5')],
  ['CSS3', icon('css3')],
  ['Tailwind CSS', icon('tailwindcss')],
  ['Git', icon('git')],
  ['GitHub', icon('github')],
  ['AWS', 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg'],
  ['Vercel', icon('vercel')],
  ['Hardware', Cpu],
  ['LAN / WAN', Network],
  ['Windows & OS', icon('windows11')],
];

// Fixed angles give a messy pile that looks the same on every visit
const angles = [-9, 3, -2, 11, -6, 0, 8, -12, 4, -3, 10, -8, 2, 7, -5, 0, -10, 6, -1, 9, -4];

const pile = { hidden: {}, visible: { transition: { staggerChildren: 0.07 } } };
const drop = {
  hidden: { opacity: 0, y: -350, rotate: 0 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    rotate: angles[i],
    transition: { type: 'spring', stiffness: 170, damping: 13 },
  }),
};

// Dragging is for mouse users only, so touch screens can still scroll
const canDrag = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;

const Skills = () => {
  const area = useRef(null);

  return (
    <MotionConfig reducedMotion="user">
      <section id="skills" ref={area} className="relative overflow-hidden bg-[#1f35ff] pt-20 text-white">
        <style>{"@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&family=Outfit:wght@400;600;800&display=swap');"}</style>

        <div className="mx-auto flex w-full max-w-6xl flex-col justify-between gap-8 px-5 font-['Outfit',sans-serif] md:flex-row md:items-start">
          <h2 className="leading-[0.85]">
            <motion.span initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.7 }} className="block text-[clamp(3.2rem,10vw,8rem)] font-extrabold uppercase tracking-tight">
              All my
            </motion.span>
            <motion.span initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="block font-['Instrument_Serif',serif] text-[clamp(3.5rem,11vw,9rem)] italic">
              technical skills
            </motion.span>
          </h2>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.35 }} className="max-w-[15rem] md:pt-4">
            <p className="text-sm leading-relaxed text-blue-100">
              React at the core, with the backend, database and cloud tools around it.
            </p>
            <a href="#projects"
              className="mt-5 inline-block rounded-full bg-white px-7 py-3 text-xs font-bold uppercase text-slate-950 transition-transform hover:scale-105">
              View my projects
            </a>
          </motion.div>
        </div>

        <motion.ul variants={pile} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }}
          className="mx-auto mt-16 flex max-w-4xl flex-wrap items-end justify-center gap-y-0.5 px-2 pb-2 font-['Instrument_Serif',serif]">
          {skills.map(([name, Logo], i) => (
            <motion.li
              key={name}
              custom={i}
              variants={drop}
              drag={canDrag}
              dragConstraints={area}
              dragElastic={0.2}
              whileHover={{ scale: 1.08, zIndex: 10 }}
              whileDrag={{ scale: 1.12, zIndex: 20 }}
              className="relative -mx-0.5 flex cursor-grab select-none items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-lg italic text-slate-950 shadow-lg active:cursor-grabbing sm:px-7 sm:py-4 sm:text-2xl"
            >
              {typeof Logo === 'string' ? (
                <img src={Logo} alt="" draggable="false" loading="lazy" className="h-5 w-5 object-contain sm:h-6 sm:w-6" />
              ) : (
                <Logo aria-hidden="true" className="h-5 w-5 text-[#1f35ff] sm:h-6 sm:w-6" />
              )}
              {name}
            </motion.li>
          ))}
        </motion.ul>
      </section>
    </MotionConfig>
  );
};

export default Skills;
