import { motion } from 'motion/react';
import { Mail, MapPin, Send } from 'lucide-react';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'rizky@example.com',
    href: 'mailto:rizky@example.com',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Indonesia',
    href: '#',
  },
];

export function Contact() {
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

      <section id="contact" className="px-6 py-32">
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
                CHAPTER 06 — CONNECT
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Left: Text Content */}
              <div>
                <h2
                  className="text-5xl md:text-6xl lg:text-7xl leading-tight mb-8"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  Let's Build
                  <br />
                  <span className="text-primary">Together</span>
                </h2>

                <p className="text-lg opacity-70 leading-relaxed mb-8">
                  Terbuka untuk magang, kolaborasi proyek, atau sekadar diskusi tentang sistem yang rapi dan interface yang tenang.
                </p>

                {/* Contact Info */}
                <div className="space-y-4 mb-8">
                  {contactInfo.map((info, index) => (
                    <motion.a
                      key={info.label}
                      href={info.href}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      whileHover={{ x: 4 }}
                      className="flex items-center gap-4 p-4 rounded-xl transition-all duration-300"
                      style={{
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                      }}
                    >
                      <div
                        className="w-12 h-12 rounded-lg flex items-center justify-center"
                        style={{
                          background: 'rgba(139, 92, 246, 0.1)',
                          border: '1px solid rgba(139, 92, 246, 0.3)',
                        }}
                      >
                        <info.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm opacity-50 mb-1">{info.label}</div>
                        <div className="opacity-90">{info.value}</div>
                      </div>
                    </motion.a>
                  ))}
                </div>

                {/* Availability Status */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-xl"
                  style={{
                    background: 'rgba(16, 185, 129, 0.1)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                  }}
                >
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-sm text-green-300">Available for opportunities (2026)</span>
                </motion.div>
              </div>

              {/* Right: Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative overflow-hidden rounded-3xl p-8"
                style={{
                  background: 'rgba(20, 20, 28, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                {/* Accent Glow */}
                <div
                  className="absolute top-0 right-0 w-64 h-64 rounded-full -translate-y-1/2 translate-x-1/2"
                  style={{
                    background: 'radial-gradient(circle, rgba(139, 92, 246, 0.2) 0%, transparent 70%)',
                    filter: 'blur(60px)',
                  }}
                />

                <form className="relative space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm mb-2 opacity-70">
                      Nama
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-3 rounded-xl outline-none transition-all duration-300 focus:ring-2"
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        color: '#e8e8f0',
                      }}
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm mb-2 opacity-70">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-3 rounded-xl outline-none transition-all duration-300 focus:ring-2"
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        color: '#e8e8f0',
                      }}
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm mb-2 opacity-70">
                      Pesan
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl outline-none transition-all duration-300 focus:ring-2 resize-none"
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        color: '#e8e8f0',
                      }}
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="group w-full px-8 py-4 rounded-xl transition-all duration-300 hover:scale-[1.02]"
                    style={{
                      background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)',
                      border: '1px solid rgba(139, 92, 246, 0.5)',
                    }}
                  >
                    <span className="flex items-center justify-center gap-2">
                      Send Message
                      <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </button>
                </form>
              </motion.div>
            </div>

            {/* Closing Line */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-center mt-20"
            >
              <p
                className="text-2xl md:text-3xl opacity-60 italic"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                "Teknologi juga bercerita—setiap interface adalah janji pada pengguna."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
