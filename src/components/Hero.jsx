import { useState, useRef } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { Star, Github, Linkedin, Phone, MessageCircle, MapPin, Volume2, VolumeX, Download } from 'lucide-react';

const BADGES = ['FULL STACK', 'AI AGENTS', 'SAAS ARCHITECT'];
const DOMAINS = ['AI FINTECH', 'MULTI-TENANT SAAS', 'E-COMMERCE', 'LOGISTICS', 'ENTERPRISE APPS'];

const PHONES = [
  { label: '+971 50 620 9017', href: 'tel:+971506209017', Icon: Phone },
  { label: '+91 93445 08260', href: 'tel:+919344508260', Icon: Phone },
  { label: '+971 58 217 7359', href: 'https://wa.me/971582177359', Icon: MessageCircle },
];

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/harishramamoorth?tab=repositories', Icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/harishramamoorthy/', Icon: Linkedin },
];

const EASE = [0.22, 1, 0.36, 1];
const rise = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE, delay },
});

const list = (delay) => ({
  hidden: {},
  visible: { transition: { delayChildren: delay, staggerChildren: 0.08 } },
});
const item = (x) => ({
  hidden: { opacity: 0, x },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } },
});
const loop = (duration) => ({ duration, repeat: Infinity, ease: 'easeInOut' });

// Letter-by-letter reveal. Each letter carries its own gradient so the clip survives the transform.
const AnimatedName = ({ delay }) => (
  <h1
    aria-label="Harish Ramamoorthy"
    className="relative z-10 px-2 whitespace-nowrap text-center text-[17vw] font-bold uppercase leading-[1.05] lg:whitespace-nowrap lg:text-[min(9.8vw,10.5rem)]"
  >
    {['Harish', 'R'].map((word, w) => (
      <span key={word} aria-hidden="true" className="mx-[0.1em] inline-block whitespace-nowrap">
        {[...word].map((char, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: delay + (w * 6 + i) * 0.035 }}
            className="inline-block bg-[linear-gradient(180deg,#fff_46%,#7cc4ff_64%,#2f7df0_88%)] bg-clip-text text-transparent"
          >
            {char}
          </motion.span>
        ))}
      </span>
    ))}
  </h1>
);

// SVG ribbons give the crisp curved edges and cost far less than large CSS blurs
const BackRibbons = () => (
  <svg
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 h-full w-full"
    viewBox="0 0 1440 900"
    preserveAspectRatio="none"
  >
    <defs>
      <radialGradient id="glow">
        <stop offset="0" stopColor="#0a2bb0" stopOpacity="0.9" />
        <stop offset="1" stopColor="#0a2bb0" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="left" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#1e5fd8" />
        <stop offset="1" stopColor="#1736b8" stopOpacity="0" />
      </linearGradient>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="14" />
      </filter>
    </defs>
    <motion.ellipse cx="60" cy="20" rx="520" ry="240" fill="url(#glow)" animate={{ opacity: [0.7, 1, 0.7] }} transition={loop(7)} />
    <path d="M-60 210 C200 380 380 640 760 900 L-60 900 Z" fill="url(#left)" filter="url(#soft)" />
  </svg>
);

// Sits ABOVE the card, so the card dissolves into the wave like the reference
const FrontWave = () => (
  <motion.svg
    aria-hidden="true"
    animate={{ y: [0, -10, 0] }}
    transition={loop(6)}
    className="pointer-events-none absolute inset-x-0 -bottom-3 z-20 h-40 w-full sm:h-72"
    viewBox="0 0 1440 280"
    preserveAspectRatio="none"
  >
    <defs>
      <linearGradient id="wave" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#1840c8" />
        <stop offset="0.45" stopColor="#1854d6" />
        <stop offset="0.75" stopColor="#11a0f5" />
        <stop offset="1" stopColor="#17d3fb" />
      </linearGradient>
      <filter id="edge" x="-10%" y="-30%" width="120%" height="160%">
        <feGaussianBlur stdDeviation="9" />
      </filter>
    </defs>
    <path
      d="M-60 165 C300 270 700 235 1000 140 C1200 75 1350 30 1500 -10 L1500 320 L-60 320 Z"
      fill="url(#wave)"
      filter="url(#edge)"
    />
  </motion.svg>
);

const Hero = ({ isLoading }) => {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);
  const start = isLoading ? 0.35 : 0.08;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="home"
        className="relative flex flex-col overflow-hidden bg-black pt-20 lg:min-h-[100svh] lg:pt-24 text-white font-['Oswald',sans-serif]"
      >
        <style>{"@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;600;700&display=swap');"}</style>
        <BackRibbons />

        <div className="relative flex flex-1 flex-col">
          <AnimatedName delay={start} />

          <div className="container-custom grid flex-1 grid-cols-1 items-end gap-5 px-4 pt-2 lg:gap-8 lg:pt-4 lg:grid-cols-12">
            {/* Left: roles + rating */}
            <motion.div
              {...rise(start + 0.2)}
              className="relative z-30 order-2 flex flex-col items-center gap-4 lg:order-1 lg:col-span-3 lg:items-start lg:justify-between lg:self-stretch lg:pt-12 lg:pb-8"
            >
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: start + 0.35 }}
                className="flex flex-wrap items-center justify-center gap-2 lg:flex-col lg:items-start lg:gap-3"
              >
                <div className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-4 text-xs font-semibold text-emerald-300 lg:min-h-0 lg:py-1.5">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  Open to Opportunities
                </div>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  href="/Harish_R_Full_Stack_Developer_Resume%20.pdf"
                  download="Harish_R_Full_Stack_Developer_Resume.pdf"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 text-xs font-bold text-slate-950 shadow-lg shadow-sky-500/20 transition-colors hover:bg-sky-100 lg:min-h-0 lg:py-2"
                >
                  <Download size={14} /> Download Resume
                </motion.a>
              </motion.div>
              <motion.ul
                variants={list(start + 0.6)}
                initial="hidden"
                animate="visible"
                className="flex flex-wrap justify-center gap-2 lg:flex-col lg:items-start"
              >
                {BADGES.map((badge) => (
                  <motion.li
                    key={badge}
                    variants={item(-24)}
                    whileHover={{ x: 6 }}
                    whileTap={{ scale: 0.95 }}
                    className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs backdrop-blur-md sm:px-5"
                  >
                    {badge}
                  </motion.li>
                ))}
              </motion.ul>
              <div className="text-center lg:text-left">
                <p className="mb-1 text-base">VERIFIED DELIVERY</p>
                <div className="flex items-center gap-1 text-sm">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: start + 1 + i * 0.1, type: 'spring' }}
                    >
                      <Star size={13} className="fill-white" />
                    </motion.span>
                  ))}
                  <span className="ml-1">5.0 (15+ PROJECTS)</span>
                </div>
              </div>
            </motion.div>

            {/* Center: portrait card */}
            <motion.div {...rise(start + 0.1)} className="relative z-10 order-1 flex justify-center px-4 lg:order-2 lg:col-span-6">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={loop(5)}
                className="w-full max-w-[300px] rounded-2xl bg-white p-3.5 pb-12 sm:max-w-[360px] text-slate-800 shadow-[0_25px_70px_rgba(14,165,233,0.35)] sm:p-8 sm:pb-28"
              >
                <div className="relative mb-3 aspect-[3/2] sm:mb-5 overflow-hidden rounded-xl bg-slate-950">
                  <video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                    src="/this_goog_remove_the_typing_so-Picsart-BackgroundRemover.webm"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const next = !isMuted;
                      setIsMuted(next);
                      if (videoRef.current) videoRef.current.muted = next;
                    }}
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-black/90"
                  >
                    {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                    <span>{isMuted ? 'Unmute' : 'Mute'}</span>
                  </button>
                </div>
                <p className="text-xs uppercase leading-relaxed sm:text-sm">
                  I believe great ideas deserve careful execution. With precision and dedication I turn
                  concepts into scalable products.
                </p>
              </motion.div>
            </motion.div>

            {/* Right: domains */}
            <motion.ul
              variants={list(start + 0.7)}
              initial="hidden"
              animate="visible"
              className="relative z-30 order-3 flex flex-wrap justify-center gap-2 pb-8 text-xs lg:gap-y-1 lg:text-base font-semibold lg:col-span-3 lg:flex-col lg:self-center lg:justify-self-end lg:pb-0"
            >
              {DOMAINS.map((domain) => (
                <motion.li key={domain} variants={item(24)} whileHover={{ x: -6 }} className="rounded-full border border-white/20 bg-black/20 px-3 py-1 hover:text-sky-300 lg:border-0 lg:bg-transparent lg:p-0">
                  {domain}
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <FrontWave />
        </div>

        {/* Contact strip */}
        <div className="relative z-30 bg-[#0b1d5c] py-4">
          <div className="container-custom flex flex-col items-center justify-between gap-4 px-4 text-sm lg:flex-row">
            <div className="grid w-full grid-cols-2 gap-2 text-xs sm:flex sm:w-auto sm:flex-wrap sm:justify-center sm:gap-6 sm:text-sm">
              <span className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-white/5 sm:min-h-0 sm:bg-transparent">
                <MapPin size={14} className="text-sky-400" /> Dubai, UAE
              </span>
              {PHONES.map(({ label, href, Icon }) => (
                <a key={href} href={href} className="flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-white/5 text-slate-300 hover:text-white sm:min-h-0 sm:bg-transparent">
                  <Icon size={14} className="text-sky-400" /> {label}
                </a>
              ))}
            </div>
            <div className="flex gap-2.5">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="rounded-full border border-white/15 p-3 transition-colors sm:p-2 hover:bg-white/15"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default Hero;
