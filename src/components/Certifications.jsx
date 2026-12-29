import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { ArrowDownRight, Download, ExternalLink, Eye, Clock, X } from 'lucide-react';

const certifications = [
  {
    id: 't4teq-web', title: 'Web Development (HTML, CSS, JS)', institution: 'T4TEQ', type: 'pdf',
    fileUrl: '/cretificate/wed%20development.pdf', fileName: 'T4TEQ-Web-Development.pdf',
    desc: 'Frontend architecture, responsive design and modern web development principles.',
  },
  {
    id: 'billianz-java', title: 'Core Java Programming', institution: 'Billianz Academy', type: 'image',
    fileUrl: '/cretificate/java.jpg', fileName: 'Billianz-Core-Java.jpg',
    desc: 'Object-oriented programming, Java fundamentals and core application development.',
  },
  // {
  //   id: 'infosys-python', title: 'Python Foundation', institution: 'Infosys Springboard', type: 'unavailable',
  //   fileUrl: null, fileName: null,
  //   desc: 'Python syntax, data structures, algorithm logic and object-oriented programming.',
  // },
  {
    id: 'sss-internship', title: 'Internship Certificate', institution: 'SSS Smart Tech', type: 'pdf',
    fileUrl: '/cretificate/SSS%20Smart%20tech%20certificate.pdf', fileName: 'SSS-Smart-Tech-Internship.pdf',
    desc: 'Hands-on internship in a professional tech environment with real industry exposure.',
  },
];

// Phones and tablets often cannot draw a PDF inside a page
const touch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

const Preview = ({ cert }) => {
  if (cert.type === 'image') {
    return <img src={cert.fileUrl} alt={`${cert.title} certificate`} loading="lazy" className="h-full w-full object-contain" />;
  }
  if (cert.type === 'pdf') {
    return (
      <iframe src={`${cert.fileUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`} title={`${cert.title} certificate`}
        loading="lazy" tabIndex={-1} className="pointer-events-none h-full w-full scale-[1.55] origin-top-left lg:scale-100 bg-white" />
    );
  }
  return (
    <span className="flex h-full flex-col items-center justify-center gap-2 p-2 text-center text-xs text-slate-500">
      {cert.fileUrl ? <Eye size={26} /> : <Clock size={26} />}
      {cert.fileUrl ? 'Tap to view' : 'Not uploaded yet'}
    </span>
  );
};

// Tilt only applies on large screens, where the cards form a fan
const looks = [
  'from-lime-300 to-emerald-500 text-slate-950 lg:-rotate-[9deg] lg:translate-y-10',
  'from-lime-800 to-stone-800 text-white lg:-rotate-3 lg:translate-y-2',
  'from-red-400 to-red-600 text-white lg:rotate-3 lg:translate-y-2',
  'from-blue-600 to-indigo-900 text-white lg:rotate-[9deg] lg:translate-y-10',
];

const notes = [
  { text: `${certifications.length} professional certificates`, pos: 'xl:left-[6%] xl:top-[52%]' },
  { text: `${new Set(certifications.map((c) => c.institution)).size} issuing institutions`, pos: 'xl:right-[6%] xl:top-[52%]' },
  { text: 'Web, Java and Python training', pos: 'xl:left-0 xl:top-[84%]' },
  { text: 'Industry internship', pos: 'xl:right-0 xl:top-[84%]' },
];

const FanCard = ({ cert, index, onOpen }) => (
  <motion.li initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
    transition={{ type: 'spring', stiffness: 90, damping: 15, delay: index * 0.08 }}
    className="relative min-w-0 hover:z-10 focus-within:z-10 lg:-mx-2 lg:w-72">
    {/* Phones: preview on the left, details on the right. From 640px: stacked */}
    <div className={`group relative grid h-full grid-cols-[6.5rem_1fr] grid-rows-[auto_1fr] gap-x-3 rounded-2xl bg-gradient-to-br p-3 shadow-xl transition-transform duration-500 focus-within:rotate-0 sm:flex sm:flex-col sm:p-4 lg:hover:-translate-y-4 lg:hover:rotate-0 lg:hover:scale-105 ${looks[index % looks.length]}`}>
      <div className="col-start-2 row-start-1 min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-widest sm:text-xs">{cert.institution}</p>
        <h3 className="mt-1 font-display text-lg font-black leading-tight sm:mb-3 sm:min-h-[3rem] sm:text-xl">{cert.title}</h3>
      </div>
      <div className="col-start-1 row-span-2 row-start-1 aspect-[3/4] overflow-hidden rounded-xl bg-white">
        <Preview cert={cert} />
      </div>
      <div className="pointer-events-none relative z-10 col-start-2 row-start-2 mt-2 flex flex-wrap items-end gap-2 self-end sm:mt-3 sm:self-auto">
        <span className="inline-flex min-h-[40px] items-center gap-1 rounded-full bg-white px-4 text-xs font-bold text-slate-900 sm:min-h-0 sm:px-3 sm:py-1.5 sm:text-[11px]">
          {cert.fileUrl ? <><Eye size={13} /> View</> : <><Clock size={13} /> Pending</>}
        </span>
        {cert.fileUrl && (
          <a href={cert.fileUrl} download={cert.fileName} aria-label={`Download ${cert.title}`}
            className="pointer-events-auto inline-flex min-h-[40px] items-center gap-1 rounded-full bg-white/90 px-4 text-xs font-bold text-slate-900 transition-colors hover:bg-white sm:min-h-0 sm:px-3 sm:py-1.5 sm:text-[11px]">
            <Download size={13} /> Download
          </a>
        )}
      </div>
      {cert.fileUrl && (
        <button type="button" aria-label={`View ${cert.title}`}
          onClick={() => (touch && cert.type === 'pdf' ? window.open(cert.fileUrl, '_blank', 'noopener') : onOpen(cert))}
          className="absolute inset-0 rounded-2xl" />
      )}
    </div>
  </motion.li>
);

const Certifications = () => {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return undefined;
    const onKey = (e) => e.key === 'Escape' && setSelected(null);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  return (
    <MotionConfig reducedMotion="user">
      <section id="certifications" className="relative overflow-hidden bg-[#FBFBFB] pb-12 pt-12 text-[#232323] md:pb-24 md:pt-20">
        <div className="relative mx-auto max-w-6xl px-4">
          <h2 className="text-center font-display text-[clamp(2rem,8.5vw,6rem)] font-black leading-none tracking-tight">
            {['Certifications', '& Achievements'].map((line, i) => (
              <motion.span key={line} className="block" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.15 }}>
                {line}
              </motion.span>
            ))}
          </h2>

          <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.35 }}
            className="mt-4 flex flex-wrap justify-center gap-2 text-sm sm:mt-5 sm:text-xl">
            <span className="rounded-full bg-slate-200/70 px-4 py-2 sm:px-6">Credentials:</span>
            <span className="rounded-full bg-[#00A8FF] px-4 py-2 text-white sm:px-6">@Harish R.</span>
          </motion.div>

          <ul className="mt-5 grid grid-cols-2 gap-2 sm:mt-7 sm:grid-cols-4 sm:gap-4 xl:static">
            {notes.map((note, i) => (
              <li key={note.text} className={`flex items-center gap-2 rounded-xl bg-white p-2 text-xs leading-snug text-slate-500 shadow-sm sm:block sm:bg-transparent sm:p-0 sm:text-sm sm:shadow-none xl:absolute xl:max-w-[8.5rem] ${note.pos}`}>
                <motion.span className="block w-fit shrink-0 text-orange-500 sm:mb-1" animate={{ x: [0, 4, 0], y: [0, 4, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.3 }}>
                  <ArrowDownRight size={18} />
                </motion.span>
                {note.text}
              </li>
            ))}
          </ul>
        </div>

        <ul className="mx-auto mt-6 grid max-w-6xl grid-cols-1 gap-3 px-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:flex lg:justify-center lg:gap-0">
          {certifications.map((cert, i) => (
            <FanCard key={cert.id} cert={cert} index={i} onOpen={setSelected} />
          ))}
        </ul>

        {typeof document !== 'undefined' &&
          createPortal(
            <AnimatePresence>
              {selected && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  onClick={() => setSelected(null)}
                  className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm">
                  <motion.div role="dialog" aria-modal="true" aria-label={selected.title}
                    initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }}
                    onClick={(e) => e.stopPropagation()}
                    className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white text-slate-900">
                    <div className="flex items-center justify-between gap-3 p-4">
                      <div className="min-w-0">
                        <p className="text-xs font-bold uppercase text-[#0088d1]">{selected.institution}</p>
                        <h3 className="truncate font-bold">{selected.title}</h3>
                      </div>
                      <button onClick={() => setSelected(null)} aria-label="Close" className="rounded-full bg-slate-100 p-2">
                        <X size={18} />
                      </button>
                    </div>
                    <div className="flex min-h-0 flex-1 justify-center overflow-auto bg-slate-100 p-3">
                      {selected.type === 'image' ? (
                        <img src={selected.fileUrl} alt={selected.title} className="max-h-[65vh] object-contain" />
                      ) : (
                        <iframe src={selected.fileUrl} title={selected.title} className="h-[65vh] w-full bg-white" />
                      )}
                    </div>
                    <div className="flex flex-wrap justify-end gap-2 p-3 text-xs font-semibold">
                      <a href={selected.fileUrl} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-4 py-2">
                        <ExternalLink size={14} /> Open in New Tab
                      </a>
                      <a href={selected.fileUrl} download={selected.fileName}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#00A8FF] px-4 py-2 text-white">
                        <Download size={14} /> Download
                      </a>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>,
            document.body
          )}
      </section>
    </MotionConfig>
  );
};

export default Certifications;
