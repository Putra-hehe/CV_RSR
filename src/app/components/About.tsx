import { motion } from 'motion/react';
// NOTE: `figma:asset/*` imports are specific to Figma Make and are not resolvable by Vite.
// The exported image is already present in `src/assets/`, so we import it via a normal path.
import profileImage from '../../assets/f0e3d5e22d355b33aa2f18bdb49c9b53ff293a37.png';

const insights = [
  {
    title: 'Cara Aku Berpikir',
    description: 'Aku mulai dari prinsip dasar, lalu membangun batasan yang sehat. Kejelasan adalah fitur.',
  },
  {
    title: 'Apa yang Aku Bangun',
    description: 'Sistem end-to-end: UI, API, alur data, dan detail kecil yang membuat produk terasa "selesai".',
  },
  {
    title: 'Yang Aku Percaya',
    description: 'Teknologi juga bercerita—setiap interface adalah janji pada pengguna.',
  },
];

export function About() {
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

      <section id="about" className="px-6 py-32">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Chapter Label */}
            <div className="mb-16">
              <span
                className="text-xs tracking-[0.3em] uppercase opacity-40"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                CHAPTER 01 — ABOUT
              </span>
            </div>

            {/* 2 Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
              {/* Left: Profile Photo with Ring */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="lg:col-span-4"
              >
                <div className="sticky top-32">
                  <div className="relative">
                    {/* Gradient Ring */}
                    <div
                      className="absolute -inset-1 rounded-3xl"
                      style={{
                        background: 'linear-gradient(135deg, #8b5cf6, #3b82f6, #f59e0b)',
                        opacity: 0.6,
                        filter: 'blur(20px)',
                      }}
                    />
                    
                    {/* Photo Container */}
                    <div
                      className="relative overflow-hidden rounded-3xl aspect-square"
                      style={{
                        background: 'rgba(20, 20, 28, 0.8)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                      }}
                    >
                      <img
                        src={profileImage}
                        alt="Rizky Saputra Ramadhan"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right: Narrative */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="lg:col-span-8 space-y-8"
              >
                <h2
                  className="text-4xl md:text-5xl leading-tight mb-8"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  Membangun dengan
                  <br />
                  <span className="text-primary">ritme yang tenang</span>
                </h2>

                <div className="space-y-6 text-lg leading-relaxed opacity-80">
                  <p>
                    Aku belajar Informatika sambil membangun hal-hal kecil yang rapi: antarmuka yang tenang,
                    backend yang masuk akal, dan eksperimen AI yang punya struktur.
                  </p>
                  <p>
                    Di luar engineering, aku menulis dan bermusik—dua cara lain untuk memahami pola, emosi, dan keputusan.
                  </p>
                  <p>
                    Minatku ada pada sistem yang "bernapas": jelas, bisa dirawat, dan tetap terasa manusiawi.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Insight Cards - Glass Premium */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {insights.map((insight, index) => (
                <motion.div
                  key={insight.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="group relative overflow-hidden rounded-2xl p-8 transition-all duration-300"
                  style={{
                    background: 'rgba(20, 20, 28, 0.6)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(20px)',
                  }}
                >
                  {/* Hover Glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: 'radial-gradient(circle at top left, rgba(139, 92, 246, 0.1) 0%, transparent 60%)',
                    }}
                  />

                  <div className="relative">
                    <h3
                      className="text-xl mb-4"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      {insight.title}
                    </h3>
                    <p className="opacity-70 leading-relaxed">{insight.description}</p>
                  </div>

                  {/* Border Accent on Hover */}
                  <div
                    className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-primary to-blue-500 group-hover:w-full transition-all duration-500"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
