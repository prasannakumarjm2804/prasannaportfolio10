import { useEffect, useRef } from 'react';
import lottie, { type AnimationItem } from 'lottie-web';
import { SAGE_PULSE_LOTTIE } from '../data/lottieAnimations';

export function LiveDot({ className = 'h-4 w-4' }: { className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const anim: AnimationItem = lottie.loadAnimation({
      container: ref.current,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      animationData: SAGE_PULSE_LOTTIE,
    });
    return () => anim.destroy();
  }, []);

  return <div ref={ref} className={className} aria-hidden="true" />;
}
