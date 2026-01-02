import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Writing } from './components/Writing';
import { Music } from './components/Music';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { BackgroundEffects } from './components/BackgroundEffects';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground relative" style={{ fontFamily: 'var(--font-sans)' }}>
      <BackgroundEffects />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Writing />
      <Music />
      <Achievements />
      <Contact />
      <Footer />
    </div>
  );
}