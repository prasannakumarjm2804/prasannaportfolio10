import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'motion/react';
import { Mail, Linkedin, Github, Code2, Globe } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onNavigate: (id: string) => void;
  ready: boolean;
}

export function HeroSection({ onNavigate, ready }: HeroSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [subIdx, setSubIdx] = useState(0);
  const [timeStr, setTimeStr] = useState('--:--:--');

  useEffect(() => {
    const iv = setInterval(() => {
      setSubIdx((prev) => (prev + 1) % PROFILE.subtitles.length);
    }, 2600);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      const s = String(now.getSeconds()).padStart(2, '0');
      setTimeStr(`${h}:${m}:${s}`);
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-fade',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'expo.out',
          clearProps: 'transform',
        },
      );
    }, ref);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 text-center"
    >
      <div className="scanlines-overlay pointer-events-none absolute inset-0 z-[1]" />
      <div className="pointer-events-none absolute h-[580px] w-[580px] rounded-full bg-[radial-gradient(circle,rgba(201,168,76,0.08)_0%,rgba(196,123,90,0.03)_42%,transparent_70%)]" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="hero-fade font-josefin mb-5 text-[11px] tracking-[6px] text-[#8B9E6B] uppercase">
          // SOFTWARE DEVELOPER &amp; M.SC. STUDENT
        </div>

        <h1 className="hero-fade font-cormorant text-[clamp(3.1rem,9.5vw,8.2rem)] leading-[0.92] font-light tracking-[5px] text-[#F5EDD8] drop-shadow-[0_0_50px_rgba(201,168,76,0.2)]">
          PRASANNA
          <br />
          KUMAR J M
        </h1>

        <div className="hero-fade mt-6 flex h-8 items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={PROFILE.subtitles[subIdx]}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="font-garamond text-lg italic text-[#C9A84C] sm:text-xl"
            >
              {PROFILE.subtitles[subIdx]}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="hero-fade mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => onNavigate('projects')}
            className="font-josefin bg-gradient-to-r from-[#C9A84C] to-[#C47B5A] px-9 py-3.5 text-[11px] font-semibold tracking-[3px] text-[#0F0B08] uppercase shadow-[0_4px_30px_rgba(201,168,76,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_40px_rgba(201,168,76,0.45)]"
          >
            VIEW PROJECTS
          </button>

          <button
            onClick={() => onNavigate('contact')}
            className="font-josefin border border-[#C9A84C] px-9 py-3.5 text-[11px] tracking-[3px] text-[#C9A84C] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C9A84C]/10 hover:shadow-[0_4px_25px_rgba(201,168,76,0.2)]"
          >
            CONTACT ME
          </button>
        </div>

        {/* Social Circle Links */}
        <div className="hero-fade mt-9 flex items-center justify-center gap-4">
          {[
            { icon: Linkedin, href: PROFILE.socials.linkedin, title: 'LinkedIn' },
            { icon: Github, href: PROFILE.socials.github, title: 'GitHub' },
            { icon: Mail, href: `mailto:${PROFILE.email}`, title: 'Email' },
            { icon: Code2, href: PROFILE.socials.leetcode, title: 'LeetCode' },
            { icon: Globe, href: PROFILE.socials.portfolio, title: 'Portfolio' },
          ].map(({ icon: Icon, href, title }) => (
            <a
              key={title}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              title={title}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A84C]/20 text-[#8A7A6A] transition-all duration-300 hover:border-[#C9A84C] hover:text-[#C9A84C] hover:shadow-[0_0_20px_rgba(201,168,76,0.25)]"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>

      {/* Live Local Clock */}
      <div className="hero-fade pointer-events-none absolute right-[5%] bottom-8 z-10 hidden text-right sm:block">
        <div className="font-josefin text-[9px] tracking-[4px] text-[#8A7A6A] uppercase">
          LOCAL TIME
        </div>
        <div className="font-cormorant mt-1 text-xl font-light tracking-[3px] text-[#C9A84C] drop-shadow-[0_0_14px_rgba(201,168,76,0.3)]">
          {timeStr}
        </div>
      </div>

      {/* Scroll Hint */}
      <div className="font-josefin pointer-events-none absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[9px] tracking-[4px] text-[#8A7A6A] uppercase">
        <span>SCROLL DOWN</span>
        <span className="h-9 w-[1px] bg-gradient-to-b from-[#C9A84C] to-transparent" />
      </div>
    </section>
  );
}
