import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (id: string) => void;
}

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'timeline', label: 'Journey' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Awards' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-32% 0px -55% 0px' },
    );

    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed inset-x-0 top-[2px] z-[1000] border-b border-[#C9A84C]/15 bg-[#0F0B08]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[58px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <button
          onClick={() => {
            setActive('');
            onNavigate('hero');
          }}
          className="font-cinzel text-base tracking-[6px] text-[#C9A84C] drop-shadow-[0_0_20px_rgba(201,168,76,0.3)] transition-opacity hover:opacity-85"
        >
          PK · FOLIO
        </button>

        <ul className="hidden items-center gap-7 md:flex">
          {LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id}>
                <button
                  onClick={() => onNavigate(link.id)}
                  className={`font-josefin relative pb-1 text-[11px] tracking-[3px] uppercase transition-colors ${
                    isActive ? 'text-[#C9A84C]' : 'text-[#8A7A6A] hover:text-[#F5EDD8]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="pkNavUnderline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-x-0 bottom-0 h-[1px] bg-[#C9A84C]"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center border border-[#C9A84C]/25 text-[#C9A84C] md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-[#C9A84C]/15 bg-[#0F0B08]/98 px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-3">
              {LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    onNavigate(link.id);
                    setOpen(false);
                  }}
                  className="font-josefin py-1 text-left text-xs tracking-[3px] text-[#F5EDD8] uppercase"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
