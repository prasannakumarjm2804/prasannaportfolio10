import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useScroll, useSpring } from 'motion/react';
import { Toaster } from 'react-hot-toast';
import { BootScreen } from './components/BootScreen';
import { GoldCursor } from './components/GoldCursor';
import { GoldDustParticles } from './components/GoldDustParticles';
import { SideDock } from './components/SideDock';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { TimelineSection } from './components/TimelineSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AwardsSection } from './components/AwardsSection';
import { ContactSection } from './components/ContactSection';
import { CommandMenu } from './components/CommandMenu';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [booted, setBooted] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleNavigate = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -58 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleBootComplete = useCallback(() => {
    setBooted(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0F0B08] text-[#F5EDD8]">
      {/* Subtle film grain */}
      <div className="grain-overlay pointer-events-none fixed inset-0 z-[80]" />

      {/* PK · FOLIO Boot Screen */}
      {!booted && <BootScreen onComplete={handleBootComplete} />}

      {/* Gold Scroll Progress Line (Motion) */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[1001] h-[2px] origin-left bg-gradient-to-r from-[#C9A84C] to-[#C47B5A] shadow-[0_0_10px_#C9A84C]"
      />

      <GoldCursor />
      <GoldDustParticles />
      <Toaster position="bottom-right" />

      <SideDock
        onTop={() => handleNavigate('hero')}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <CommandMenu
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onNavigate={handleNavigate}
      />

      <Navbar onNavigate={handleNavigate} />

      <main className="relative z-10">
        <HeroSection onNavigate={handleNavigate} ready={booted} />
        <AboutSection />
        <TimelineSection />
        <ProjectsSection />
        <AwardsSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
