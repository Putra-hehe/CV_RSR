import { motion, useMotionValue, useTransform } from 'motion/react';
import { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, Twitter, Download, ArrowRight } from 'lucide-react';
// NOTE: `figma:asset/*` imports are specific to Figma Make and are not resolvable by Vite.
// The exported image is already present in `src/assets/`, so we import it via a normal path.
import profileImage from '../../assets/f0e3d5e22d355b33aa2f18bdb49c9b53ff293a37.png';

const roles = [
  'Full-Stack Engineer',
  'AI & Software Enthusiast',
  'Writer',
  'Musician',
  'Creative Technologist',
];

const stats = [
  { label: 'Systems Built', value: '12+', color: 'rgba(139, 92, 246, 0.2)' },
  { label: 'Creative Works', value: '8+', color: 'rgba(59, 130, 246, 0.2)' },
  { label: 'Domains', value: '4+', color: 'rgba(245, 158, 11, 0.2)' },
];

const socialLinks = [
  { icon: Github, href: '#', label: 'Github' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Mail, href: '#contact', label: 'Email' },
];

export function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-300, 300], [5, -5]);
  const rotateY = useTransform(mouseX, [-300, 300], [-5, 5]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  return (
    <section id="intro" className="relative min-h-screen flex items-center px-6 pt-32 pb-20">
      <div className="max-w-7xl mx-auto w-full">
        {/* Chapter Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span
            className="text-xs tracking-[0.3em] uppercase opacity-40"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            CHAPTER 00 — INTRO
          </span>
        </motion.div>

        {/* Main Grid: Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Column: Typography (6-7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Name - Display XL with Gradient */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1
                className="text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight mb-6"
                style={{
                  fontFamily: 'var(--font-serif)',
                  background: 'linear-gradient(135deg, #e8e8f0 0%, #8b5cf6 50%, #e8e8f0 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundSize: '200% auto',
                }}
              >
                Rizky Saputra
                <br />
                Ramadhan
              </h1>
            </motion.div>

            {/* Rotating Roles - Display L */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="h-16 overflow-hidden"
            >
              <motion.div
                key={currentRoleIndex}
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -60, opacity: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="text-2xl md:text-3xl text-muted-foreground"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                {roles[currentRoleIndex]}
              </motion.div>
            </motion.div>

            {/* Tagline - Body Large */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg md:text-xl max-w-2xl leading-relaxed opacity-80"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Engineering dengan selera—logika yang rapi, makna yang terasa.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              {/* Primary CTA - Glass with Glow */}
              <a
                href="#contact"
                className="group relative px-8 py-4 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105"
                style={{
                  background: 'rgba(139, 92, 246, 0.15)',
                  border: '1px solid rgba(139, 92, 246, 0.4)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: 'radial-gradient(circle at center, rgba(139, 92, 246, 0.3) 0%, transparent 70%)',
                    filter: 'blur(20px)',
                  }}
                />
                <span className="relative flex items-center gap-2 text-primary font-medium">
                  Hire Me
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </a>

              {/* Secondary CTA - Ghost with Underline */}
              <a
                href="#"
                className="group px-8 py-4 rounded-xl transition-all duration-300 hover:bg-white/5"
                style={{
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                <span className="relative flex items-center gap-2 text-foreground/80 font-medium">
                  Download CV
                  <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                  <span
                    className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary group-hover:w-full transition-all duration-300"
                  />
                </span>
              </a>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex gap-4 pt-6"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group"
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 opacity-60 group-hover:opacity-100 group-hover:text-primary transition-all" />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Visual Panel (5-6 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="lg:col-span-5"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
              mouseX.set(0);
              mouseY.set(0);
            }}
          >
            <motion.div
              style={{
                rotateX,
                rotateY,
                transformPerspective: 1000,
              }}
              className="relative"
            >
              {/* Film Still Card with Profile Photo */}
              <div
                className="relative overflow-hidden rounded-3xl aspect-[4/5]"
                style={{
                  background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                {/* Profile Image */}
                <img
                  src={profileImage}
                  alt="Rizky Saputra Ramadhan"
                  className="w-full h-full object-cover"
                />
                
                {/* Gradient Overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, transparent 0%, rgba(10, 10, 15, 0.7) 100%)',
                  }}
                />

                {/* Availability Badge */}
                <div className="absolute bottom-8 left-8 right-8">
                  <div
                    className="px-4 py-3 rounded-xl backdrop-blur-xl"
                    style={{
                      background: 'rgba(20, 20, 28, 0.8)',
                      border: '1px solid rgba(139, 92, 246, 0.3)',
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-sm opacity-90">Available for internship & collaboration (2026)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Accent Glow */}
              <div
                className="absolute -inset-4 -z-10 opacity-30"
                style={{
                  background: 'radial-gradient(circle at top right, rgba(139, 92, 246, 0.3), transparent 60%)',
                  filter: 'blur(60px)',
                }}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Mini Stats - Glass Pills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -4, scale: 1.02 }}
              className="relative overflow-hidden rounded-2xl p-6 transition-all duration-300"
              style={{
                background: 'rgba(20, 20, 28, 0.6)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(20px)',
              }}
            >
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full -translate-y-1/2 translate-x-1/2"
                style={{
                  background: stat.color,
                  filter: 'blur(40px)',
                }}
              />
              <div className="relative">
                <div className="text-3xl font-bold mb-2" style={{ fontFamily: 'var(--font-serif)' }}>
                  {stat.value}
                </div>
                <div className="text-sm opacity-60" style={{ fontFamily: 'var(--font-sans)' }}>
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
