import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Volume2, VolumeX, Share2, Mail, Command } from 'lucide-react';
import toast from 'react-hot-toast';
import { PROFILE } from '../data/portfolioData';

interface SideDockProps {
  onTop: () => void;
  onOpenCommand: () => void;
}

export function SideDock({ onTop, onOpenCommand }: SideDockProps) {
  const [visible, setVisible] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const audioRef = useRef<{ ctx: AudioContext; osc: OscillatorNode; gain: GainNode } | null>(null);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 280);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleSound = () => {
    try {
      if (!soundOn) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(60, ctx.currentTime);
        gain.gain.setValueAtTime(0.02, ctx.currentTime);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        audioRef.current = { ctx, osc, gain };
        setSoundOn(true);
        toast.success('Ambient hum enabled', {
          style: { background: '#1A1510', color: '#F5EDD8', border: '1px solid rgba(201,168,76,0.35)' },
        });
      } else if (audioRef.current) {
        audioRef.current.osc.stop();
        audioRef.current.ctx.close();
        audioRef.current = null;
        setSoundOn(false);
      }
    } catch {
      toast.error('Audio unavailable');
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      toast.success('Email copied to clipboard', {
        style: { background: '#1A1510', color: '#8B9E6B', border: '1px solid #8B9E6B' },
      });
    } catch {
      toast.error('Copy failed');
    }
  };

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: PROFILE.name, url: window.location.href });
        return;
      } catch {
        // fallback to copy
      }
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success('Portfolio link copied', {
        style: { background: '#1A1510', color: '#F5EDD8', border: '1px solid rgba(201,168,76,0.35)' },
      });
    } catch {
      toast.error('Share unavailable');
    }
  };

  return (
    <aside
      className={`fixed top-1/2 left-0 z-50 hidden -translate-y-1/2 flex-col gap-2 rounded-r border border-l-0 border-[#C9A84C]/20 bg-[#1A1510]/92 p-2 backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] lg:flex ${
        visible ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      {[
        { icon: ArrowUp, label: 'Back to Top', onClick: onTop, active: false },
        { icon: soundOn ? Volume2 : VolumeX, label: 'Ambient Sound', onClick: toggleSound, active: soundOn },
        { icon: Share2, label: 'Share Link', onClick: share, active: false },
        { icon: Mail, label: 'Copy Email', onClick: copyEmail, active: false },
        { icon: Command, label: 'Quick Menu (⌘K)', onClick: onOpenCommand, active: false },
      ].map(({ icon: Icon, label, onClick, active }) => (
        <button
          key={label}
          onClick={onClick}
          aria-label={label}
          className={`group relative flex h-10 w-10 items-center justify-center border transition-all duration-200 ${
            active
              ? 'border-[#C9A84C] bg-[#C9A84C]/10 text-[#C9A84C]'
              : 'border-[#C9A84C]/15 text-[#8A7A6A] hover:border-[#C9A84C] hover:bg-[#C9A84C]/[0.06] hover:text-[#C9A84C]'
          }`}
        >
          <Icon className="h-4 w-4" />
          <span className="font-josefin pointer-events-none absolute left-[calc(100%+10px)] border border-[#C9A84C]/20 bg-[#1A1510] px-2.5 py-1 text-[10px] tracking-[2px] whitespace-nowrap text-[#F5EDD8] uppercase opacity-0 transition-opacity group-hover:opacity-100">
            {label}
          </span>
        </button>
      ))}
    </aside>
  );
}
