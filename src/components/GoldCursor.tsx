import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function GoldCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [crosshair, setCrosshair] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      if (!visible) setVisible(true);
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const target = e.target as HTMLElement | null;
      setCrosshair(Boolean(target?.closest('a, button')));
    };

    const onClick = (e: MouseEvent) => {
      const ripple = document.createElement('div');
      ripple.style.cssText = `
        position: fixed;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        width: 0px;
        height: 0px;
        border-radius: 50%;
        border: 1px solid #C9A84C;
        pointer-events: none;
        z-index: 9996;
        transform: translate(-50%, -50%);
      `;
      document.body.appendChild(ripple);
      gsap.to(ripple, {
        width: 72,
        height: 72,
        opacity: 0,
        duration: 0.55,
        ease: 'power2.out',
        onComplete: () => ripple.remove(),
      });
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('click', onClick, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('click', onClick);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [visible]);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[9990] hidden lg:block transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C9A84C]/55 transition-[width,height] duration-200 ${
          crosshair ? 'h-9 w-9 bg-[#C9A84C]/10' : 'h-6 w-6 bg-transparent'
        }`}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9A84C] shadow-[0_0_12px_rgba(201,168,76,0.75)]"
      />
    </div>
  );
}
