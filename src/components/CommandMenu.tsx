import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Search,
  CornerDownLeft,
  Copy,
  Layers,
  Award,
  Mail,
  User,
  Clock,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { PROFILE } from '../data/portfolioData';

interface CommandMenuProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

interface CmdItem {
  id: string;
  label: string;
  hint: string;
  icon: typeof Layers;
  run: () => void;
}

export function CommandMenu({ open, onClose, onNavigate }: CommandMenuProps) {
  const [query, setQuery] = useState('');
  const [idx, setIdx] = useState(0);

  const items = useMemo<CmdItem[]>(() => {
    const copy = async (value: string, label: string) => {
      try {
        await navigator.clipboard.writeText(value);
        toast.success(`${label} copied`, {
          style: {
            background: '#1A1510',
            color: '#8B9E6B',
            border: '1px solid #8B9E6B',
            fontSize: '12px',
          },
        });
      } catch {
        toast.error('Copy failed');
      }
      onClose();
    };

    return [
      { id: 'email', label: 'Copy Email', hint: PROFILE.email, icon: Copy, run: () => copy(PROFILE.email, 'Email') },
      { id: 'phone', label: 'Copy Phone', hint: PROFILE.phone, icon: Copy, run: () => copy(PROFILE.phone, 'Phone') },
      { id: 'about', label: '01 About & Active Build', hint: 'SSVEP BCI · Terminal', icon: User, run: () => { onNavigate('about'); onClose(); } },
      { id: 'timeline', label: '02 Education & Experience', hint: 'Journey', icon: Clock, run: () => { onNavigate('timeline'); onClose(); } },
      { id: 'projects', label: '03 Projects Built', hint: 'AWS · SIH · MERN', icon: Layers, run: () => { onNavigate('projects'); onClose(); } },
      { id: 'awards', label: '04 Awards & Certifications', hint: 'Oracle · NVIDIA', icon: Award, run: () => { onNavigate('achievements'); onClose(); } },
      { id: 'contact', label: '05 Get In Touch', hint: 'Links & Dossier', icon: Mail, run: () => { onNavigate('contact'); onClose(); } },
    ];
  }, [onClose, onNavigate]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) => i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => setIdx(0), [query, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setIdx((p) => (p + 1) % Math.max(filtered.length, 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setIdx((p) => (p - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1));
      } else if (e.key === 'Enter' && filtered[idx]) {
        e.preventDefault();
        filtered[idx].run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [filtered, idx, onClose, open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[9500] flex items-start justify-center bg-black/75 px-4 pt-[15vh] backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden border border-[#C9A84C]/30 bg-[#1A1510] shadow-2xl"
          >
            <div className="flex items-center gap-2.5 border-b border-[#C9A84C]/15 px-4 py-3.5">
              <Search className="h-4 w-4 text-[#C9A84C]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a section or quick action..."
                className="font-garamond w-full bg-transparent text-base text-[#F5EDD8] placeholder:text-[#8A7A6A] focus:outline-none"
              />
              <button
                onClick={onClose}
                className="p-1 text-[#8A7A6A] hover:text-[#F5EDD8]"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[45vh] overflow-y-auto p-1.5">
              {filtered.map((item, i) => {
                const Icon = item.icon;
                const active = i === idx;
                return (
                  <button
                    key={item.id}
                    onMouseEnter={() => setIdx(i)}
                    onClick={item.run}
                    className={`flex w-full items-center justify-between px-3.5 py-2.5 text-left transition-colors ${
                      active
                        ? 'bg-[#C9A84C]/15 text-[#F5EDD8]'
                        : 'text-[#8A7A6A] hover:bg-[#C9A84C]/[0.06]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 font-garamond text-sm">
                      <Icon className="h-3.5 w-3.5 text-[#C9A84C]" />
                      <span>{item.label}</span>
                    </span>
                    <span className="font-josefin flex items-center gap-2 text-[10px] tracking-[1px] text-[#8A7A6A] uppercase">
                      {item.hint}
                      {active && <CornerDownLeft className="h-3 w-3 text-[#C9A84C]" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
