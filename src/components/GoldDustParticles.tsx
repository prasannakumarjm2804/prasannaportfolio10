import { useEffect, useMemo, useState } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import type { ISourceOptions } from '@tsparticles/engine';

export function GoldDustParticles() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      if (active) setReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const options: ISourceOptions = useMemo(
    () => ({
      fullScreen: { enable: false },
      fpsLimit: 60,
      detectRetina: true,
      background: { color: 'transparent' },
      interactivity: {
        events: {
          onHover: { enable: true, mode: 'grab' },
        },
        modes: {
          grab: {
            distance: 135,
            links: { opacity: 0.2, color: '#C9A84C' },
          },
        },
      },
      particles: {
        color: { value: ['#C9A84C', '#D4AF65', '#C47B5A'] },
        links: {
          color: '#C9A84C',
          distance: 130,
          enable: true,
          opacity: 0.06,
          width: 0.8,
        },
        move: {
          enable: true,
          speed: 0.3,
          direction: 'none',
          random: true,
          outModes: { default: 'out' },
        },
        number: {
          density: { enable: true, width: 1440, height: 900 },
          value: 44,
        },
        opacity: {
          value: { min: 0.1, max: 0.35 },
          animation: { enable: true, speed: 0.45, sync: false },
        },
        shape: { type: 'circle' },
        size: { value: { min: 1, max: 2 } },
      },
    }),
    [],
  );

  if (!ready) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 opacity-80">
      <Particles id="pk-gold-dust" options={options} className="h-full w-full" />
    </div>
  );
}
