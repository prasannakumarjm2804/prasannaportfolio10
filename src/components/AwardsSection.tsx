import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function AwardsSection() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.award-reveal',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 78%',
            once: true,
          },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="achievements"
      ref={ref}
      className="relative border-t border-[#C9A84C]/15 bg-[#13100C] px-[5%] py-24"
    >
      <div className="font-cormorant pointer-events-none absolute top-1/2 -left-4 -translate-y-1/2 text-[14rem] leading-none font-light italic text-[#C9A84C]/[0.03] select-none sm:text-[18rem]">
        04
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="award-reveal">
          <div className="font-josefin flex items-center gap-4 text-[10px] tracking-[6px] text-[#8B9E6B] uppercase">
            <span className="h-[1px] w-10 bg-[#8B9E6B]" />
            04 — RECOGNITION
          </div>
          <h2 className="font-cormorant mt-3 text-4xl font-light italic tracking-[4px] text-[#F5EDD8] sm:text-6xl">
            AWARDS &amp; <span className="text-[#C9A84C]">CERTS_</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Left: Ranked Achievements */}
          <div>
            <div className="font-josefin mb-5 border-b border-[#C9A84C]/15 pb-2 text-[10px] tracking-[4px] text-[#C9A84C] uppercase">
              // ACHIEVEMENTS
            </div>
            <div className="space-y-3.5">
              {ACHIEVEMENTS.map((item) => (
                <div
                  key={item.title}
                  className="award-reveal bronze-card flex items-start gap-5 p-4"
                >
                  <div className="font-cormorant min-w-[46px] text-3xl leading-none font-light italic text-[#D4AF65]">
                    {item.rank}
                  </div>
                  <div>
                    <strong className="font-garamond block text-base font-medium text-[#F5EDD8]">
                      {item.title}
                    </strong>
                    <span className="font-josefin mt-0.5 block text-[11px] tracking-[1px] text-[#8A7A6A]">
                      {item.event}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Holographic Shimmer Certifications */}
          <div>
            <div className="font-josefin mb-5 border-b border-[#C9A84C]/15 pb-2 text-[10px] tracking-[4px] text-[#C9A84C] uppercase">
              // CERTIFICATIONS
            </div>
            <div className="space-y-3.5">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="award-reveal bronze-card cert-shimmer flex items-center gap-4 p-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#8B9E6B]/25 bg-[#8B9E6B]/[0.06] text-lg">
                    {cert.icon}
                  </div>
                  <div>
                    <div className="font-garamond text-base text-[#F5EDD8]">
                      {cert.title}
                    </div>
                    <div className="font-josefin mt-0.5 text-[10px] tracking-[1.5px] text-[#8A7A6A] uppercase">
                      {cert.issuer} · {cert.year}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
