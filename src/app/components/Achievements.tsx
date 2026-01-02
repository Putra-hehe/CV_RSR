import { motion } from 'motion/react';
import { Award, Code, FileText, Zap } from 'lucide-react';

const achievements = {
  focus: [
    { label: 'Struktur Data', icon: Code },
    { label: 'Web Dev', icon: Code },
    { label: 'Basis Data', icon: Code },
    { label: 'Pengantar ML', icon: Code },
  ],
  certifications: [
    { label: 'Web Fundamentals', icon: Award },
    { label: 'Git Collaboration', icon: Award },
    { label: 'Basic ML', icon: Award },
  ],
  highlights: [
    { label: 'konsisten shipping', icon: Zap },
    { label: 'dokumentasi jelas', icon: FileText },
    { label: 'craft UI yang rapi', icon: Zap },
  ],
};

export function Achievements() {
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

      <section className="px-6 py-32">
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
                CHAPTER 05 — CREDENTIALS
              </span>
            </div>

            <h2
              className="text-4xl md:text-5xl mb-16"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Achievements
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {/* Focus Studi */}
              <div>
                <h3 className="text-xl mb-6 opacity-70" style={{ fontFamily: 'var(--font-serif)' }}>
                  Fokus Studi
                </h3>
                <div className="space-y-3">
                  {achievements.focus.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05, duration: 0.4 }}
                      className="flex items-center gap-3 p-3 rounded-lg transition-all duration-300 hover:bg-white/5"
                      style={{
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                      }}
                    >
                      <item.icon className="w-4 h-4 text-primary opacity-60" />
                      <span className="opacity-80">{item.label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div>
                <h3 className="text-xl mb-6 opacity-70" style={{ fontFamily: 'var(--font-serif)' }}>
                  Sertifikasi
                </h3>
                <div className="space-y-3">
                  {achievements.certifications.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05, duration: 0.4 }}
                      className="flex items-center gap-3 p-3 rounded-lg transition-all duration-300 hover:bg-white/5"
                      style={{
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                      }}
                    >
                      <item.icon className="w-4 h-4 text-blue-500 opacity-60" />
                      <span className="opacity-80">{item.label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div>
                <h3 className="text-xl mb-6 opacity-70" style={{ fontFamily: 'var(--font-serif)' }}>
                  Highlight
                </h3>
                <div className="space-y-3">
                  {achievements.highlights.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05, duration: 0.4 }}
                      className="flex items-center gap-3 p-3 rounded-lg transition-all duration-300 hover:bg-white/5"
                      style={{
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                      }}
                    >
                      <item.icon className="w-4 h-4 text-amber-500 opacity-60" />
                      <span className="opacity-80">{item.label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
