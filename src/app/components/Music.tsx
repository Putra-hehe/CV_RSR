import { motion } from 'motion/react';
import { Music2, Play } from 'lucide-react';

const instruments = ['Gitar', 'Piano/Keys'];

const tracks = [
  {
    title: 'Rangka Tengah Malam',
    subtitle: 'sketsa instrumental',
    mood: 'sinematik / reflektif',
    note: 'layer pelan, build perlahan, resolusi bersih',
    duration: '4:32',
    waveColor: '#8b5cf6',
  },
  {
    title: 'Sinyal Lembut',
    subtitle: 'improvisasi singkat',
    mood: 'hangat / minimal',
    note: 'memberi ruang, membiarkan hening tetap hidup',
    duration: '3:18',
    waveColor: '#3b82f6',
  },
  {
    title: 'Loop untuk Belajar',
    subtitle: 'set loop fokus',
    mood: 'tenang / konsentrasi',
    note: 'dibuat sebagai latar deep work, bukan pertunjukan',
    duration: '12:45',
    waveColor: '#f59e0b',
  },
];

export function Music() {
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

      <section id="music" className="px-6 py-32">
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
                CHAPTER 04 — FIELD LOG
              </span>
            </div>

            <h2
              className="text-4xl md:text-5xl mb-8"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Music & Expression
            </h2>

            {/* Intro */}
            <div className="mb-16 max-w-3xl">
              <div className="flex flex-wrap gap-3 mb-6 items-center">
                <Music2 className="w-5 h-5 text-primary" />
                <span className="opacity-50">Instrumen:</span>
                {instruments.map((instrument, index) => (
                  <span key={instrument} className="opacity-80">
                    {instrument}
                    {index < instruments.length - 1 && <span className="mx-2 opacity-30">·</span>}
                  </span>
                ))}
              </div>
              <p className="text-lg opacity-70 leading-relaxed italic">
                Musik tempatku melatih kesabaran: timing, restraint, dan mendengar.
              </p>
            </div>

            {/* Tracks Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {tracks.map((track, index) => (
                <motion.div
                  key={track.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ y: -6 }}
                  className="group relative overflow-hidden rounded-2xl"
                  style={{
                    background: 'rgba(20, 20, 28, 0.6)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(20px)',
                  }}
                >
                  <div className="p-8">
                    {/* Play Button Overlay */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex-1">
                        <h3
                          className="text-xl mb-1"
                          style={{ fontFamily: 'var(--font-serif)' }}
                        >
                          {track.title}
                        </h3>
                        <p className="text-sm opacity-50 italic">{track.subtitle}</p>
                      </div>
                      <button
                        className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 opacity-60 hover:opacity-100 hover:scale-110"
                        style={{
                          background: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                        }}
                      >
                        <Play className="w-5 h-5 ml-0.5" fill="currentColor" />
                      </button>
                    </div>

                    {/* Waveform Visualizer */}
                    <div
                      className="relative h-20 mb-6 rounded-lg overflow-hidden"
                      style={{
                        background: 'rgba(0, 0, 0, 0.2)',
                      }}
                    >
                      <div className="absolute inset-0 flex items-center justify-center gap-1 px-4">
                        {Array.from({ length: 40 }).map((_, i) => (
                          <motion.div
                            key={i}
                            className="flex-1 rounded-full"
                            style={{
                              background: track.waveColor,
                              opacity: 0.3,
                            }}
                            animate={{
                              height: [
                                `${20 + Math.random() * 60}%`,
                                `${20 + Math.random() * 60}%`,
                              ],
                            }}
                            transition={{
                              duration: 1 + Math.random() * 2,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                          />
                        ))}
                      </div>

                      {/* Progress Bar */}
                      <motion.div
                        className="absolute bottom-0 left-0 h-[2px]"
                        style={{
                          background: track.waveColor,
                        }}
                        animate={{
                          width: ['0%', '100%'],
                        }}
                        transition={{
                          duration: 8,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                      />
                    </div>

                    {/* Details */}
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between items-center opacity-60">
                        <span>Mood</span>
                        <span>{track.mood}</span>
                      </div>
                      <div className="opacity-60">
                        <span className="opacity-50">Catatan: </span>
                        {track.note}
                      </div>
                      <div className="pt-3 border-t border-white/10 flex justify-between items-center opacity-50">
                        <span>Duration</span>
                        <span>{track.duration}</span>
                      </div>
                    </div>
                  </div>

                  {/* Hover Glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at top, ${track.waveColor}20, transparent 60%)`,
                    }}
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
