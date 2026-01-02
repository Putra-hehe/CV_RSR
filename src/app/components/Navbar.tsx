import { motion, useScroll } from 'motion/react';
import { useState, useEffect } from 'react';

const navItems = [
  { label: 'Intro', href: '#intro' },
  { label: 'About', href: '#about' },
  { label: 'Works', href: '#projects' },
  { label: 'Notes', href: '#writing' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState('intro');
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => item.href.substring(1));
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Scroll Progress */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent z-50 origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-40 mt-6"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div
            className="relative overflow-hidden rounded-2xl backdrop-blur-xl border"
            style={{
              background: 'rgba(20, 20, 28, 0.6)',
              borderColor: 'rgba(255, 255, 255, 0.1)',
            }}
          >
            <div className="px-8 py-4 flex items-center justify-between">
              {/* Logo */}
              <a
                href="#intro"
                className="font-serif text-xl tracking-tight hover:text-primary transition-colors"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                RSR
              </a>

              {/* Nav Links */}
              <div className="hidden md:flex items-center gap-8">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="relative group"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <span
                      className="text-sm tracking-wide transition-colors"
                      style={{
                        color: activeSection === item.href.substring(1) ? '#8b5cf6' : '#9ca3af',
                      }}
                    >
                      {item.label}
                    </span>
                    {activeSection === item.href.substring(1) && (
                      <motion.div
                        layoutId="activeSection"
                        className="absolute -bottom-1 left-0 right-0 h-[2px] bg-primary"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                ))}
              </div>

              {/* CTA */}
              <a
                href="#contact"
                className="px-6 py-2 rounded-lg text-sm transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
                style={{
                  background: 'rgba(139, 92, 246, 0.1)',
                  border: '1px solid rgba(139, 92, 246, 0.3)',
                  color: '#8b5cf6',
                }}
              >
                Let's Talk
              </a>
            </div>
          </div>
        </div>
      </motion.nav>
    </>
  );
}
