import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TIMELINE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function TimelineSection() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.tl-row',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 76%',
            once: true,
          },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="timeline"
      ref={ref}
      className="relative border-t border-[#C9A84C]/15 bg-[#0F0B08] px-[5%] py-24"
    >
      <div className="font-cormorant pointer-events-none absolute top-1/2 -left-4 -translate-y-1/2 text-[14rem] leading-none font-light italic text-[#C9A84C]/[0.03] select-none sm:text-[18rem]">
        02
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="font-josefin flex items-center gap-4 text-[10px] tracking-[6px] text-[#8B9E6B] uppercase">
          <span className="h-[1px] w-10 bg-[#8B9E6B]" />
          02 — EDUCATION &amp; EXPERIENCE
        </div>
        <h2 className="font-cormorant mt-3 text-4xl font-light italic tracking-[4px] text-[#F5EDD8] sm:text-6xl">
          MY <span className="text-[#C9A84C]">JOURNEY_</span>
        </h2>

        <div className="relative mt-14">
          <div className="absolute top-0 bottom-0 left-3 w-[1px] bg-gradient-to-b from-transparent via-[#C9A84C]/40 to-transparent md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-10">
            {TIMELINE.map((entry) => {
              const isLeft = entry.side === 'left';
              return (
                <div
                  key={`${entry.year}-${entry.title}`}
                  className="tl-row relative grid grid-cols-1 items-center gap-3 pl-9 md:grid-cols-11 md:gap-0 md:pl-0"
                >
                  {/* Left Side */}
                  <div
                    className={`md:col-span-5 md:pr-8 md:text-right ${
                      isLeft ? '' : 'md:order-3 md:pl-8 md:pr-0 md:text-left'
                    }`}
                  >
                    <div className="font-cormorant text-3xl font-light italic text-[#C9A84C] drop-shadow-[0_0_16px_rgba(201,168,76,0.25)]">
                      {entry.year}
                    </div>
                    <div className="font-josefin mt-1 text-[10px] tracking-[2px] text-[#8A7A6A] uppercase">
                      {entry.schoolOrOrg}
                    </div>
                  </div>

                  {/* Center Dot */}
                  <div className="absolute top-2 left-[5px] flex items-center justify-center md:static md:order-2 md:col-span-1">
                    <span className="h-3.5 w-3.5 rounded-full border border-[#C9A84C] bg-[#0F0B08] shadow-[0_0_12px_rgba(201,168,76,0.45)]" />
                  </div>

                  {/* Right Side */}
                  <div
                    className={`md:col-span-5 md:pl-8 ${
                      isLeft ? 'md:order-3' : 'md:order-1 md:pr-8 md:pl-0 md:text-right'
                    }`}
                  >
                    <div className="font-garamond text-lg font-medium text-[#F5EDD8]">
                      {entry.title}
                    </div>
                    <div className="font-josefin mt-1 text-[10px] tracking-[2px] text-[#8B9E6B] uppercase">
                      {entry.result}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
