import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface BootScreenProps {
  onComplete: () => void;
}

const LINES = [
  '— Curating portfolio...',
  '— Loading Prasanna Kumar J M',
  '— Preparing the experience...',
  '— Welcome ✦',
];

export function BootScreen({ onComplete }: BootScreenProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const obj = { p: 0 };
    const tl = gsap.timeline({
      onComplete: () => onComplete(),
    });

    tl.to(obj, {
      p: 100,
      duration: 1.35,
      ease: 'power2.inOut',
      onUpdate: () => setPct(Math.floor(obj.p)),
    }).to(wrapRef.current, {
      opacity: 0,
      duration: 0.65,
      delay: 0.15,
      ease: 'power2.out',
    });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={wrapRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-7 bg-[#0F0B08] px-6"
    >
      <div className="font-cinzel text-center text-2xl tracking-[10px] text-[#C9A84C] drop-shadow-[0_0_32px_rgba(201,168,76,0.4)] sm:text-4xl">
        PK · FOLIO
      </div>

      <div className="font-josefin w-full max-w-[340px] space-y-2 text-left text-xs tracking-[2px]">
        {LINES.map((line, i) => {
          const threshold = i === 0 ? 0 : i === 1 ? 25 : i === 2 ? 58 : 88;
          const visible = pct >= threshold;
          return (
            <div
              key={line}
              className={`transition-all duration-300 ${
                visible ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
              } ${i === 3 ? 'text-[#C9A84C]' : 'text-[#8B9E6B]'}`}
            >
              {line}
            </div>
          );
        })}
      </div>

      <div className="w-full max-w-[340px]">
        <div className="h-[2px] w-full overflow-hidden bg-[#C9A84C]/15">
          <div
            className="h-full bg-gradient-to-r from-[#C9A84C] to-[#C47B5A] shadow-[0_0_12px_rgba(201,168,76,0.5)] transition-all duration-75"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="font-josefin mt-2 text-center text-[11px] tracking-[4px] text-[#8A7A6A]">
          {pct}%
        </div>
      </div>
    </div>
  );
}
