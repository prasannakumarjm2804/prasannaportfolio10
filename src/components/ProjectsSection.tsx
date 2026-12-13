import { useMemo, useRef, useState, type MouseEvent } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCreative, Pagination, Keyboard, A11y } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, X } from 'lucide-react';
import { PROJECTS, type ProjectEntry } from '../data/portfolioData';

const FILTERS = [
  { id: 'all', label: 'ALL' },
  { id: 'rd', label: 'R&D' },
  { id: 'cloud', label: 'CLOUD' },
  { id: 'sih', label: 'SIH' },
  { id: 'consult', label: 'CONSULTANCY' },
  { id: 'personal', label: 'PERSONAL' },
] as const;

type FilterId = (typeof FILTERS)[number]['id'];

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterId>('all');
  const [selected, setSelected] = useState<ProjectEntry | null>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);

  const items = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  const handleCardMove = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="projects"
      className="relative border-t border-[#C9A84C]/15 bg-[#161209] px-[5%] py-24"
    >
      <div className="font-cormorant pointer-events-none absolute top-1/2 -right-4 -translate-y-1/2 text-[14rem] leading-none font-light italic text-[#C9A84C]/[0.03] select-none sm:text-[18rem]">
        03
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="font-josefin flex items-center gap-4 text-[10px] tracking-[6px] text-[#8B9E6B] uppercase">
              <span className="h-[1px] w-10 bg-[#8B9E6B]" />
              03 — WORK
            </div>
            <h2 className="font-cormorant mt-3 text-4xl font-light italic tracking-[4px] text-[#F5EDD8] sm:text-6xl">
              PROJECTS <span className="text-[#C9A84C]">BUILT_</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="flex h-10 w-10 items-center justify-center border border-[#C9A84C]/25 bg-[#1A1510] text-[#C9A84C] transition-colors hover:border-[#C9A84C]"
              aria-label="Previous project"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="flex h-10 w-10 items-center justify-center border border-[#C9A84C]/25 bg-[#1A1510] text-[#C9A84C] transition-colors hover:border-[#C9A84C]"
              aria-label="Next project"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Filter Pills with Motion layoutId */}
        <div className="mt-8 flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => {
                  setFilter(f.id);
                  swiperRef.current?.slideTo(0);
                }}
                className={`font-josefin relative border px-5 py-2 text-[10px] tracking-[3px] uppercase transition-colors ${
                  active
                    ? 'border-[#C9A84C] text-[#0F0B08] font-semibold'
                    : 'border-[#C9A84C]/18 text-[#8A7A6A] hover:border-[#C9A84C] hover:text-[#C9A84C]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="folioProjectFilter"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#C9A84C]"
                  />
                )}
                <span className="relative z-10">{f.label}</span>
              </button>
            );
          })}
        </div>

        {/* Swiper Creative Slide Transition */}
        <div className="mt-10 overflow-hidden">
          <Swiper
            key={filter}
            modules={[EffectCreative, Pagination, Keyboard, A11y]}
            onSwiper={(s) => {
              swiperRef.current = s;
            }}
            effect="creative"
            creativeEffect={{
              prev: { shadow: false, translate: ['-15%', 0, -100], opacity: 0.45 },
              next: { translate: ['100%', 0, 0] },
            }}
            grabCursor
            slidesPerView={1}
            keyboard={{ enabled: true }}
            pagination={{ clickable: true }}
            className="folio-swiper"
          >
            {items.map((project) => (
              <SwiperSlide key={project.id}>
                <article
                  onMouseMove={handleCardMove}
                  onClick={() => setSelected(project)}
                  className="bronze-card relative cursor-pointer p-7 sm:p-10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-josefin border border-[#C9A84C]/40 bg-[#C9A84C]/[0.07] px-3 py-1 text-[10px] tracking-[2px] text-[#C9A84C] uppercase">
                      {project.badge}
                    </span>
                    <span className="font-cormorant text-4xl font-light italic text-[#C9A84C]/15">
                      {project.num}
                    </span>
                  </div>

                  <h3 className="font-cormorant mt-4 text-3xl font-normal italic tracking-[2px] text-[#F5EDD8] sm:text-4xl">
                    {project.title}
                  </h3>

                  <p className="font-garamond mt-3 max-w-2xl text-base leading-relaxed text-[#9C8E7E] sm:text-lg">
                    {project.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#C9A84C]/15 pt-5">
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-josefin border border-[#C9A84C]/20 px-2.5 py-1 text-[10px] tracking-[1.5px] text-[#C9A84C] uppercase"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="font-josefin inline-flex items-center gap-1 border border-[#C9A84C]/35 px-3 py-1.5 text-[10px] tracking-[2px] text-[#C9A84C] uppercase hover:bg-[#C9A84C]/10"
                        >
                          LIVE DEMO
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      <span className="font-josefin text-[10px] tracking-[2px] text-[#8B9E6B] uppercase">
                        INSPECT BRIEF →
                      </span>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Case Study Slide-Over Sheet */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[95] flex justify-end bg-black/75 backdrop-blur-sm"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 330, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-lg flex-col overflow-y-auto border-l border-[#C9A84C]/25 bg-[#110E0A] p-7 sm:p-9"
            >
              <div className="flex items-center justify-between border-b border-[#C9A84C]/15 pb-4">
                <span className="font-josefin text-[10px] tracking-[3px] text-[#C9A84C] uppercase">
                  {selected.badge}
                </span>
                <button
                  onClick={() => setSelected(null)}
                  className="flex h-8 w-8 items-center justify-center border border-[#C9A84C]/25 text-[#C9A84C] hover:bg-[#C9A84C]/10"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h3 className="font-cormorant mt-6 text-3xl italic text-[#F5EDD8]">
                {selected.title}
              </h3>
              <p className="font-garamond mt-3 text-base leading-relaxed text-[#9C8E7E]">
                {selected.summary}
              </p>

              <ul className="mt-6 space-y-3 border-t border-[#C9A84C]/15 pt-5">
                {selected.details.map((d, i) => (
                  <li
                    key={i}
                    className="font-garamond flex items-start gap-2.5 text-base text-[#E8D9BB]"
                  >
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#8B9E6B]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-[#C9A84C]/15 pt-5">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-josefin border border-[#C9A84C]/25 px-3 py-1 text-[10px] tracking-[1.5px] text-[#C9A84C] uppercase"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
