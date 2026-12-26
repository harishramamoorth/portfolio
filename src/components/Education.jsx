import { motion } from 'framer-motion';
import { GraduationCap, ShieldCheck, Eye, Download, Award, Calendar } from 'lucide-react';

const featuredMCA = {
  degree: 'Master of Computer Applications (MCA)',
  institution: 'Bishop Heber College, Trichy',
  period: '2023 – 2025',
  percent: '70.08%',
  logo: '/education/bishopheber.png',
  attestation: {
    badges: ['MEA India Attested', 'MOFA UAE Attested'],
    fileUrl: '/Scroll%20effect/MCA-MOFA.pdf',
    fileName: 'MCA-MOFA-Attested-Degree.pdf',
  },
};

const previousEducation = [
  {
    level: 'Undergraduate',
    degree: 'B.Sc. Computer Science',
    institution: "St. Joseph's College, Trichy",
    period: '2020 – 2023',
    score: '7.5 CGPA',
    logo: '/education/st%20joseph.png',
    initials: 'SJC',
  },
  {
    level: 'Higher Secondary (12th)',
    degree: 'HSC – Computer Science',
    institution: 'Little Scholars School, Thanjavur',
    period: '2019 – 2020',
    logo: '/education/little%20scholar.png',
    initials: 'LSS',
  },
  {
    level: 'Secondary (10th)',
    degree: 'SSLC',
    institution: 'Don Bosco Boys Matric Hr. Sec. School, Thanjavur',
    period: '2017 – 2018',
    logo: '/education/Do%20Bosco.png',
    initials: 'DB',
  },
];

const Education = () => {
  return (
    <section id="education" className="py-24 bg-[#f4f8ff] text-slate-900 relative overflow-hidden">
      {/* Subtle Blue Ambient Glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-blue-200/40 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-sky-200/35 blur-[100px]" />

      <div className="container-custom relative z-10">
        {/* 1. Academic Journey Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-blue-200 shadow-sm text-xs font-semibold tracking-widest uppercase text-blue-600 mb-4">
            <GraduationCap size={14} /> Education
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-950">
            Academic{' '}
            <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
              Journey
            </span>
          </h2>
          <div className="w-14 h-1 bg-gradient-to-r from-blue-600 to-sky-500 rounded-full mx-auto mt-4" />
        </motion.div>

        {/* 2. Featured MCA Card + Official Attestation */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="rounded-3xl bg-gradient-to-br from-[#0f296b] via-[#173d9c] to-[#0284c7] p-6 sm:p-10 text-white shadow-2xl shadow-blue-900/20 mb-10 border border-blue-400/25"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Institution + Degree */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold tracking-wider uppercase text-sky-200">
                  <Award size={13} /> Featured Degree
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-blue-100">
                  <Calendar size={13} /> {featuredMCA.period}
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-400/20 border border-emerald-300/30 text-xs font-bold text-emerald-200">
                  {featuredMCA.percent}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-2 shadow-lg flex items-center justify-center shrink-0">
                  <img
                    src={featuredMCA.logo}
                    alt={featuredMCA.institution}
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                    {featuredMCA.degree}
                  </h3>
                  <p className="text-sm sm:text-base text-sky-200 font-medium mt-1">
                    {featuredMCA.institution}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Official Attestation Verification Box */}
            <div className="lg:col-span-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-5 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-sky-200">
                <ShieldCheck size={16} className="text-emerald-300" />
                Official Degree Attestation
              </div>

              <div className="flex flex-wrap gap-2">
                {featuredMCA.attestation.badges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/15 border border-emerald-300/30 text-xs font-semibold text-emerald-100"
                  >
                    <ShieldCheck size={12} /> {badge}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={featuredMCA.attestation.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#0f296b] text-xs font-bold hover:bg-sky-50 transition-colors shadow-sm"
                >
                  <Eye size={14} /> View Certificate
                </a>
                <a
                  href={featuredMCA.attestation.fileUrl}
                  download={featuredMCA.attestation.fileName}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/35 bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-colors"
                >
                  <Download size={14} /> Download PDF
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3. Previous Education Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {previousEducation.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/10 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[11px] font-semibold">
                    {edu.level}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    {edu.score && (
                      <span className="whitespace-nowrap px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
                        {edu.score}
                      </span>
                    )}
                    <span className="whitespace-nowrap text-xs font-medium text-slate-500">{edu.period}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 mb-2">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-xs font-black text-blue-700 shrink-0 overflow-hidden">
                    <img
                      src={edu.logo}
                      alt={edu.institution}
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      className="w-full h-full object-contain p-1"
                    />
                    <span className="sr-only">{edu.initials}</span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 leading-snug">{edu.degree}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{edu.institution}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
