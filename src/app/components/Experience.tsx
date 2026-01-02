import { motion } from 'motion/react';
import { Briefcase, Users, Rocket } from 'lucide-react';

const experiences = [
  {
    icon: Briefcase,
    title: 'Kontributor Proyek Software/Web',
    context: 'Proyek kampus & kolaborasi kecil',
    points: [
      'Membuat komponen UI reusable + merapikan design tokens agar konsisten.',
      'Mengimplementasikan API sederhana dan alur data supaya logika tidak duplikasi.',
      'Menulis dokumentasi keputusan ("kenapa struktur ini") agar sistem mudah dirawat.',
    ],
    color: '#8b5cf6',
  },
  {
    icon: Users,
    title: 'Organisasi Mahasiswa — Peran Tech/Media',
    context: '',
    points: [
      'Mengirim landing page/internal tools dengan deadline dan ownership yang jelas.',
      'Merapikan struktur informasi (navigasi, hierarki) agar mudah dipahami non-teknis.',
      'Koordinasi lintas tim dengan workflow sederhana yang reliable.',
    ],
    color: '#3b82f6',
  },
  {
    icon: Rocket,
    title: 'Independent Builder',
    context: '',
    points: [
      'Konsisten mengirim proyek kecil end-to-end: rencana → build → iterasi.',
      'Belajar menahan diri: fitur secukupnya, struktur sejelas mungkin.',
    ],
    color: '#f59e0b',
  },
];

export function Experience() {
  return (
    <section className="px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl p-8"
                style={{
                  background: 'rgba(20, 20, 28, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                  style={{
                    background: `${exp.color}20`,
                    border: `1px solid ${exp.color}40`,
                  }}
                >
                  <exp.icon className="w-7 h-7" style={{ color: exp.color }} />
                </div>

                {/* Title */}
                <h3
                  className="text-xl mb-2"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {exp.title}
                </h3>
                {exp.context && (
                  <p className="text-sm opacity-50 mb-6 italic">{exp.context}</p>
                )}

                {/* Points */}
                <ul className="space-y-4">
                  {exp.points.map((point, i) => (
                    <li key={i} className="opacity-70 leading-relaxed text-sm flex items-start">
                      <span
                        className="mr-3 mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: exp.color }}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Hover Glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at top left, ${exp.color}15, transparent 60%)`,
                  }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
