import { useEffect, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CURRENT_PROJECT, SKILLS_CORE } from '../data/portfolioData';
import { LiveDot } from './LiveDot';

gsap.registerPlugin(ScrollTrigger);

const INITIAL_TERM = [
  '> const dev = {',
  '    name: "Prasanna Kumar J M",',
  '    stack: ["MERN", "AWS", "Java 17", "Deep Learning"],',
  '    cgpa: "7.26", status: "available"',
  '  }',
  '> dev.currentBuild()',
  '  [ACTIVE] SSVEP Brain-Computer Interface (2026)',
  '  STATUS: 200 OK ✓',
];

const JOKES = [
  'Why do programmers prefer dark mode? Light attracts bugs.',
  '99 little bugs in the code... fix one... 127 bugs in the code.',
  'A SQL query walks into a bar and asks two tables: "Can I JOIN you?"',
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [termOutput, setTermOutput] = useState<string[]>(INITIAL_TERM);
  const [cmd, setCmd] = useState('');
  const [jokeIdx, setJokeIdx] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleTerminalSubmit = (e: FormEvent) => {
    e.preventDefault();
    const val = cmd.trim().toLowerCase();
    if (!val) return;
    let response = 'Command not found. Try: help, skills, current, joke, clear';
    if (val === 'clear') {
      setTermOutput(INITIAL_TERM);
      setCmd('');
      return;
    } else if (val === 'help') {
      response = 'Commands: help · skills · current · joke · clear';
    } else if (val === 'skills') {
      response = 'MERN · Java SE 17 · AWS Serverless · TensorFlow/Keras · OCI GenAI';
    } else if (val === 'current') {
      response = `${CURRENT_PROJECT.title} (${CURRENT_PROJECT.badge})`;
    } else if (val === 'joke') {
      response = JOKES[jokeIdx % JOKES.length];
      setJokeIdx((i) => i + 1);
    }

    setTermOutput((prev) => [...prev, `> ${val}`, `  ${response}`]);
    setCmd('');
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-t border-[#C9A84C]/15 bg-[#13100C] px-[5%] py-24"
    >
      <div className="font-cormorant pointer-events-none absolute top-1/2 -right-6 -translate-y-1/2 text-[14rem] leading-none font-light italic text-[#C9A84C]/[0.03] select-none sm:text-[18rem]">
        01
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="about-reveal">
          <div className="font-josefin flex items-center gap-4 text-[10px] tracking-[6px] text-[#8B9E6B] uppercase">
            <span className="h-[1px] w-10 bg-[#8B9E6B]" />
            01 — ABOUT ME &amp; ACTIVE BUILD
          </div>
          <h2 className="font-cormorant mt-3 text-4xl font-light italic tracking-[4px] text-[#F5EDD8] sm:text-6xl">
            WHO AM <span className="text-[#C9A84C]">I_</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left Typographic Crest + Bio + Metrics */}
          <div className="about-reveal lg:col-span-6">
            <div className="flex items-center gap-6">
              <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-[#C9A84C]/40 bg-[#1A1510] shadow-[0_0_30px_rgba(201,168,76,0.16)]">
                <span className="font-cormorant text-3xl italic text-[#C9A84C]">
                  PK
                </span>
              </div>
              <div>
                <div className="font-josefin text-xs tracking-[3px] text-[#F5EDD8] uppercase">
                  Prasanna Kumar J M
                </div>
                <div className="font-garamond mt-1 text-base italic text-[#C9A84C]">
                  Software Developer · M.Sc. Software Systems
                </div>
              </div>
            </div>

            <div className="font-garamond mt-7 space-y-4 text-lg leading-relaxed text-[#9C8E7E]">
              <p>
                Motivated Software Developer with hands-on experience in{' '}
                <span className="text-[#C9A84C]">full-stack MERN development</span>,{' '}
                <span className="text-[#C9A84C]">AWS serverless cloud</span>, and{' '}
                <span className="text-[#C9A84C]">AI/deep learning applications</span>.
              </p>
              <p>
                Pursuing M.Sc. Software Systems at Kongu Engineering College (CGPA{' '}
                <span className="text-[#F5EDD8]">7.26</span>). Certified in{' '}
                <span className="text-[#C9A84C]">
                  Java SE 17, OCI Generative AI, NVIDIA Deep Learning &amp; Oracle APEX
                </span>
                .
              </p>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { num: '7.26', label: 'CGPA' },
                { num: '5+', label: 'Projects' },
                { num: '4', label: 'Certs' },
                { num: '1st', label: 'UI/UX' },
              ].map((stat) => (
                <div key={stat.label} className="bronze-card p-4 text-center">
                  <div className="font-cormorant text-3xl font-semibold text-[#C9A84C]">
                    {stat.num}
                  </div>
                  <div className="font-josefin mt-1 text-[10px] tracking-[3px] text-[#8A7A6A] uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive prasanna.exe Terminal + Currently Working On */}
          <div className="about-reveal space-y-5 lg:col-span-6">
            <div className="border border-[#C9A84C]/20 bg-[#0C0907] shadow-[0_0_32px_rgba(201,168,76,0.07)]">
              <div className="flex items-center gap-2 border-b border-[#C9A84C]/15 bg-[#110D0A] px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="font-josefin ml-auto text-[10px] tracking-[3px] text-[#8A7A6A] uppercase">
                  prasanna.exe
                </span>
              </div>

              <div className="font-garamond max-h-[210px] overflow-y-auto p-5 text-[15px] leading-7">
                {termOutput.map((line, i) => (
                  <div
                    key={i}
                    className={
                      line.startsWith('>')
                        ? 'text-[#C9A84C]'
                        : line.includes('STATUS') || line.includes('ACTIVE')
                          ? 'text-[#F5EDD8]'
                          : 'text-[#8B9E6B]'
                    }
                  >
                    {line}
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleTerminalSubmit}
                className="flex items-center gap-2 border-t border-[#C9A84C]/15 px-5 py-2.5"
              >
                <span className="font-josefin text-xs text-[#C9A84C]">&gt;</span>
                <input
                  value={cmd}
                  onChange={(e) => setCmd(e.target.value)}
                  placeholder="type a command (try: help, skills, current, joke)"
                  className="font-josefin w-full bg-transparent text-xs tracking-wide text-[#8B9E6B] placeholder:text-[#66594C] focus:outline-none"
                />
              </form>
            </div>

            {/* Currently Working On Highlight */}
            <div className="bronze-card p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-josefin text-[10px] tracking-[3px] text-[#8B9E6B] uppercase">
                  <LiveDot className="h-3.5 w-3.5" />
                  {CURRENT_PROJECT.badge}
                </span>
              </div>
              <h3 className="font-cormorant mt-2 text-2xl italic text-[#F5EDD8]">
                {CURRENT_PROJECT.title}
              </h3>
              <p className="font-garamond mt-1.5 text-sm leading-relaxed text-[#9C8E7E]">
                {CURRENT_PROJECT.summary}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {CURRENT_PROJECT.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-josefin border border-[#C9A84C]/20 bg-[#C9A84C]/[0.04] px-2.5 py-0.5 text-[10px] tracking-[1.5px] text-[#C9A84C] uppercase"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Core Tech Stack Strip */}
        <div className="about-reveal mt-12 border-t border-[#C9A84C]/15 pt-8">
          <div className="font-josefin mb-4 text-[10px] tracking-[4px] text-[#C9A84C] uppercase">
            // CORE TECH STACK
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            {SKILLS_CORE.map((skill) => (
              <div
                key={skill}
                className="font-josefin border border-[#C9A84C]/18 bg-[#C9A84C]/[0.025] px-3 py-2.5 text-center text-[10px] tracking-[1.8px] text-[#C9A84C] uppercase transition-colors hover:border-[#C47B5A] hover:text-[#F5EDD8]"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
