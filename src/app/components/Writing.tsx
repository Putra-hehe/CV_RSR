import { motion } from 'motion/react';
import { BookOpen } from 'lucide-react';

const writings = [
  {
    title: 'Membangun Sistem yang Tenang',
    type: 'Esai',
    excerpt: 'Dulu aku mengejar fitur. Sekarang aku mengejar struktur. Sistem yang tenang bukan karena ia sedikit—tapi karena tiap bagian tahu tempatnya.',
    color: 'rgba(139, 92, 246, 0.2)',
  },
  {
    title: 'Catatan sebagai Arsitektur',
    type: 'Refleksi',
    excerpt: 'Catatan itu ruang. Tautan itu lorong. Lama-lama, peta itu jadi cermin: bagaimana cara berpikirmu—dan bagaimana kamu berubah.',
    color: 'rgba(59, 130, 246, 0.2)',
  },
  {
    title: 'Interface adalah Janji',
    type: 'Esai pendek',
    excerpt: 'Setiap tombol adalah janji. Setiap empty state adalah nada bicara. Orang tidak sekadar memakai software—mereka merasakan keputusan di baliknya.',
    color: 'rgba(16, 185, 129, 0.2)',
  },
  {
    title: 'Draf untuk Diri di Masa Depan',
    type: 'Prosa singkat',
    excerpt: 'Aku menulis untuk meninggalkan jejak kecil. Bukan untuk membuktikan aku benar—tapi untuk mengingat apa yang terasa penting saat aku belum yakin.',
    color: 'rgba(245, 158, 11, 0.2)',
  },
];

export function Writing() {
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

      <section id="writing" className="px-6 py-32">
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
                CHAPTER 03 — NOTES
              </span>
            </div>

            <div className="flex items-end justify-between mb-16">
              <h2
                className="text-4xl md:text-5xl"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Writing & Stories
              </h2>
              <span className="text-sm opacity-50 hidden md:block">Digital Book Gallery</span>
            </div>

            {/* Digital Book Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {writings.map((writing, index) => (
                <motion.article
                  key={writing.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ y: -6 }}
                  className="group relative overflow-hidden rounded-2xl cursor-pointer"
                  style={{
                    background: 'rgba(20, 20, 28, 0.6)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(20px)',
                  }}
                >
                  {/* Colored Accent Bar */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1"
                    style={{
                      background: `linear-gradient(90deg, ${writing.color.replace('0.2', '0.6')}, transparent)`,
                    }}
                  />

                  <div className="p-8">
                    {/* Book Icon + Type */}
                    <div className="flex items-center gap-3 mb-6">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{
                          background: writing.color,
                          border: `1px solid ${writing.color.replace('0.2', '0.4')}`,
                        }}
                      >
                        <BookOpen className="w-5 h-5 opacity-80" />
                      </div>
                      <span
                        className="text-xs tracking-wider uppercase opacity-50"
                        style={{ fontFamily: 'var(--font-sans)' }}
                      >
                        {writing.type}
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      className="text-2xl mb-4 group-hover:text-primary transition-colors duration-300"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      {writing.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="opacity-70 leading-relaxed italic text-sm">
                      "{writing.excerpt}"
                    </p>

                    {/* Read More */}
                    <div className="mt-6 flex items-center gap-2 text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span>Read More</span>
                      <motion.span
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </div>
                  </div>

                  {/* Glow on Hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at bottom right, ${writing.color}, transparent 60%)`,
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
