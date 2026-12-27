import { useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { ArrowRight, Check, Copy, Github, Linkedin, Mail, MapPin, MessageCircle } from 'lucide-react';

const EMAIL = 'harishramu9344@gmail.com';
const GMAIL = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;
const WHATSAPP = 'https://wa.me/971582177359';
const LINKEDIN = 'https://www.linkedin.com/in/harishramamoorthy/';
const GITHUB = 'https://github.com/harishramamoorth';

const phones = [
  { label: 'UAE', value: '+971 50 620 9017', href: 'tel:+971506209017' },
  { label: 'India', value: '+91 93445 08260', href: 'tel:+919344508260' },
  { label: 'WhatsApp', value: '+971 58 217 7359', href: WHATSAPP },
];

const socials = [
  { label: 'Email', href: GMAIL, Icon: Mail },
  { label: 'WhatsApp', href: WHATSAPP, Icon: MessageCircle },
  { label: 'LinkedIn', href: LINKEDIN, Icon: Linkedin },
  { label: 'GitHub', href: GITHUB, Icon: Github },
];

const pages = ['Home', 'Experience', 'Projects', 'Skills', 'Certifications'];

const external = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {});
const heading = "font-['Staatliches',Impact,sans-serif] font-normal uppercase";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay },
});

const Button = ({ href, children }) => (
  <a href={href} {...external(href)}
    className="group mt-3 flex w-full items-center justify-center gap-3 rounded-full bg-black px-6 py-3.5 sm:mt-4 sm:inline-flex sm:w-auto text-sm font-medium text-white transition-transform hover:-translate-y-1">
    {children}
    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1.5" />
  </a>
);

const Contact = () => {
  const [status, setStatus] = useState('');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus('Copied');
    } catch {
      setStatus('Press and hold the address to copy');
    }
    setTimeout(() => setStatus(''), 2500);
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* !p-0 / !m-0 override global section spacing; the shadow paints over any gap left below */}
      <section id="contact" className="relative !m-0 bg-[#431407] !p-0 text-black shadow-[0_120px_0_0_#431407]">
        <style>{"@import url('https://fonts.googleapis.com/css2?family=Staatliches&display=swap');"}</style>

        {/* Heading */}
        <div className="bg-white">
          <motion.div {...reveal()} className="mx-auto max-w-6xl px-5 pb-6 pt-8 md:py-20">
            <h2 className={`${heading} text-[clamp(2.8rem,13vw,7rem)] leading-none`}>Contact me</h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed sm:text-lg">
              Have a project in mind or looking for a developer? Don’t hesitate to reach out, and let’s have a conversation.
            </p>
          </motion.div>
        </div>

        {/* Details band */}
        <div className="bg-[#FAFAFA] py-6 md:py-14">
          <div className="mx-auto grid max-w-6xl gap-7 px-5 lg:grid-cols-[1.3fr_1fr_auto] lg:gap-12">
            <motion.div {...reveal()} className="min-w-0">
              <h3 className={`${heading} text-3xl text-orange-500`}>Get in touch</h3>
              <p className="mt-1 max-w-sm text-sm text-slate-600">
                Want to connect or have a question? Send me an email.
              </p>
              <a href={GMAIL} {...external(GMAIL)}
                className="font-display font-bold lowercase mt-3 block text-[clamp(1.35rem,5.8vw,2.6rem)] leading-tight underline-offset-8 transition-colors [overflow-wrap:anywhere] hover:text-orange-500 hover:underline">
                harishramu9344<wbr />@gmail.com
              </a>
              <button type="button" onClick={copyEmail}
                className="mt-2 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-sm text-slate-600 transition-colors hover:text-orange-500">
                {status === 'Copied' ? <Check size={15} className="text-orange-500" /> : <Copy size={15} />}
                <span aria-live="polite">{status || 'Copy email'}</span>
              </button>

              <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
                {phones.map(({ label, value, href }) => (
                  <li key={label}>
                    <a href={href} {...external(href)} className="group flex min-h-[52px] items-center justify-between gap-3 py-2 active:bg-orange-50">
                      <span className="text-xs uppercase tracking-widest text-slate-500 transition-colors group-hover:text-orange-500">{label}</span>
                      <span className={`${heading} text-2xl transition-all group-hover:-translate-x-2 group-hover:text-orange-500`}>{value}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div {...reveal(0.1)}>
              <h3 className={`${heading} text-3xl text-orange-500`}>Send a message</h3>
              <p className="mt-1 text-sm text-slate-600">
                Share your project idea or a question on WhatsApp. My inbox is always open.
              </p>
              <Button href={WHATSAPP}>Send message</Button>

              <h3 className={`${heading} mt-8 text-3xl text-orange-500`}>Work with me</h3>
              <p className="mt-1 text-sm text-slate-600">
                I’m available for work. Connect on LinkedIn to talk about roles and collaborations.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <Button href={LINKEDIN}>Connect now</Button>
                <a href="/Harish_R_Full_Stack_Developer_Resume%20.pdf" download="Harish_R_Full_Stack_Developer_Resume.pdf"
                  className="mt-3 flex items-center justify-center gap-2 rounded-full border border-black px-6 py-3 sm:mt-4 sm:inline-flex text-sm font-medium transition-all duration-300 hover:border-orange-500 hover:bg-orange-500 hover:text-white">
                  Download Resume
                </a>
              </div>

              <p className="mt-6 flex items-center gap-2 text-sm font-medium">
                <MapPin size={16} className="text-orange-500" /> Dubai, UAE
                <span className="ml-2 h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" /> Available
              </p>
            </motion.div>

            <ul className="hidden gap-3 sm:flex lg:flex-col">
              {socials.map(({ label, href, Icon }, i) => (
                <motion.li key={label} {...reveal(0.15 + i * 0.08)}>
                  <a href={href} {...external(href)} aria-label={label}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-200/70 transition-all hover:rotate-12 hover:bg-black hover:text-white">
                    <Icon size={18} />
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* Closing banner */}
        <div className="relative overflow-hidden bg-gradient-to-b from-black via-[#160b02] to-[#431407] px-4 pt-10 text-center text-white md:pt-20"
          style={{ paddingBottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))' }}>
          <h2 className="relative bg-gradient-to-b from-white via-orange-100 to-orange-400 bg-clip-text text-[clamp(2.6rem,11vw,8rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-transparent">
            {['Let’s work', 'together.'].map((line, i) => (
              <motion.span key={line} {...reveal(i * 0.15)} className="block">{line}</motion.span>
            ))}
          </h2>

          <a href={GMAIL} {...external(GMAIL)}
            className="group relative mx-auto mt-6 flex max-w-xl items-center gap-3 text-xs text-orange-200 transition-colors hover:text-orange-400 sm:text-lg">
            <span>Have a project in mind?</span>
            <span aria-hidden="true" className="relative h-[2px] min-w-[2rem] flex-1 bg-orange-500/60">
              <motion.span className="absolute -top-[11px] right-0 text-orange-400" animate={{ x: [-8, 2, -8] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
                <ArrowRight size={24} />
              </motion.span>
            </span>
            <span>Say hello</span>
          </a>

          <ul className="relative mt-6 grid grid-cols-2 gap-2 text-sm text-slate-200 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-6">
            {socials.map(({ label, href }) => (
              <li key={label}>
                <a href={href} {...external(href)} className="block rounded-xl border border-white/10 py-2.5 transition-colors sm:border-0 sm:py-1.5 hover:text-orange-400 hover:underline">{label}</a>
              </li>
            ))}
          </ul>

          <div className="relative mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-slate-300 lg:flex-row">
            <nav aria-label="Footer" className="grid w-full grid-cols-3 gap-x-2 sm:flex sm:w-auto sm:flex-wrap sm:justify-center sm:gap-x-4">
              {pages.map((page) => (
                <a key={page} href={`#${page.toLowerCase()}`} className="py-2.5 transition-colors hover:text-orange-400 sm:py-1.5">{page}</a>
              ))}
            </nav>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="text-slate-400">© {new Date().getFullYear()} Harish R • Dubai, UAE</span>
              <a href="#home" className="rounded-full border border-orange-500/40 px-3 py-2 font-semibold text-orange-400 transition-colors hover:bg-orange-500 hover:text-black">
                Back to Top ↑
              </a>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default Contact;
