import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    number: '01',
    title: 'SORA Notes',
    category: 'Full-Stack',
    oneLiner: 'Sistem catatan terstruktur untuk belajar yang konsisten.',
    problem: 'Catatan tersebar di banyak aplikasi, review jadi lambat dan tidak konsisten.',
    solution: 'Membuat aplikasi catatan dengan tagging, backlink, dan "mode belajar" yang menonjolkan recall.',
    result: 'Review mingguan lebih cepat, konteks tidak sering berpindah, catatan lebih rapi untuk jangka panjang.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind', 'Auth'],
  },
  {
    number: '02',
    title: 'QueueSense',
    category: 'AI / Software',
    oneLiner: 'Sistem bantu triase tugas agar prioritas lebih jelas.',
    problem: 'Backlog yang besar membuat keputusan prioritas sering reaktif dan melelahkan.',
    solution: 'Merancang classifier ringan + rules engine untuk menyarankan kategori, urgensi, dan langkah berikutnya.',
    result: 'Prioritas lebih konsisten, keputusan "apa dulu" lebih cepat, beban kognitif berkurang.',
    stack: ['Python', 'FastAPI', 'NLP ringan', 'SQLite', 'Docker'],
  },
  {
    number: '03',
    title: 'MuseGrid',
    category: 'Creative Tech',
    oneLiner: 'Generator mood-board yang menerjemahkan teks ke arah visual editorial.',
    problem: 'Ide sering berhenti di "rasa", karena arah visual belum konkret.',
    solution: 'Membuat alat yang mengubah kata kunci menjadi saran tipografi, palet, dan layout grid bergaya editorial.',
    result: 'Eksplorasi art direction lebih cepat untuk proyek kecil dan prototipe.',
    stack: ['React', 'SVG/Canvas', 'Design Tokens', 'Motion Prototype'],
  },
  {
    number: '04',
    title: 'Campus Flow',
    category: 'Full-Stack',
    oneLiner: 'Sistem sederhana untuk alur kerja organisasi: request, approval, timeline.',
    problem: 'Operasional dilacak manual, update sering hilang, ownership tidak jelas.',
    solution: 'Dashboard role-based dengan status tugas, approval flow, dan tampilan timeline.',
    result: 'Transparansi meningkat, handoff lebih rapi, koordinasi lebih mulus.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'React', 'JWT', 'CI dasar'],
  },
  {
    number: '05',
    title: 'Quiet UI Lab',
    category: 'Eksperimental',
    oneLiner: 'Laboratorium micro-interaction untuk UI yang terasa tenang dan mahal.',
    problem: 'Banyak interface terasa "ramai"; aku ingin motion yang halus tapi tetap bermakna.',
    solution: 'Playground untuk hover states, parallax tipis, dan transisi berbasis tipografi.',
    result: 'Kumpulan pola motion + timing yang bisa dipakai ulang untuk proyek lain.',
    stack: ['HTML/CSS', 'Motion (GSAP/Framer-style)', 'Catatan performa'],
  },
];

export function Projects() {
  return (
    <>
      {/* Section Divider */}
      <div className="px-6">
        <div className="max-w-7xl mx-auto">
          <div
            className="h-[1px]"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(139, 92, 246, 0.3) 50%, transparent 100%)',
            }}
          />
        </div>
      </div>

      <section id="projects" className="px-6 py-32">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Chapter Label */}
            <div className="mb-8">
              <span
                className="text-xs tracking-[0.3em] uppercase opacity-40"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                CHAPTER 02 — SELECTED WORKS
              </span>
            </div>

            <h2
              className="text-4xl md:text-5xl mb-16"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Featured Projects
            </h2>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <motion.article
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ delay: index * 0.1, duration: 0.7 }}
                  className="group relative overflow-hidden rounded-2xl aspect-[4/5]"
                  style={{
                    background: 'rgba(20, 20, 28, 0.6)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(20px)',
                  }}
                >
                  {/* Base Content */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between mb-4">
                        <span className="text-6xl font-bold opacity-10" style={{ fontFamily: 'var(--font-serif)' }}>
                          {project.number}
                        </span>
                        <span
                          className="px-3 py-1 rounded-lg text-xs"
                          style={{
                            background: 'rgba(139, 92, 246, 0.1)',
                            border: '1px solid rgba(139, 92, 246, 0.3)',
                            color: '#8b5cf6',
                          }}
                        >
                          {project.category}
                        </span>
                      </div>
                      <h3 className="text-2xl mb-2" style={{ fontFamily: 'var(--font-serif)' }}>
                        {project.title}
                      </h3>
                      <p className="text-sm opacity-70 italic">{project.oneLiner}</p>
                    </div>

                    {/* Stack Pills */}
                    <div className="flex flex-wrap gap-2">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs rounded-lg"
                          style={{
                            background: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 3 && (
                        <span className="px-3 py-1 text-xs opacity-50">
                          +{project.stack.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Hover Overlay - Reveal Details */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 p-8 flex flex-col justify-between"
                    style={{
                      background: 'rgba(10, 10, 15, 0.95)',
                      backdropFilter: 'blur(30px)',
                    }}
                  >
                    <div className="space-y-4 overflow-y-auto">
                      <div>
                        <h4 className="text-xs uppercase tracking-wider opacity-50 mb-2">Masalah</h4>
                        <p className="text-sm leading-relaxed opacity-90">{project.problem}</p>
                      </div>
                      <div>
                        <h4 className="text-xs uppercase tracking-wider opacity-50 mb-2">Solusi</h4>
                        <p className="text-sm leading-relaxed opacity-90">{project.solution}</p>
                      </div>
                      <div>
                        <h4 className="text-xs uppercase tracking-wider opacity-50 mb-2">Hasil</h4>
                        <p className="text-sm leading-relaxed opacity-90">{project.result}</p>
                      </div>
                    </div>

                    <button
                      className="flex items-center gap-2 text-primary mt-4"
                      style={{
                        borderTop: '1px solid rgba(139, 92, 246, 0.3)',
                        paddingTop: '1rem',
                      }}
                    >
                      <span className="text-sm">View Details</span>
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </motion.div>

                  {/* Hover Border Glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      border: '1px solid rgba(139, 92, 246, 0.5)',
                      borderRadius: '1rem',
                    }}
                  />
                </motion.article>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
