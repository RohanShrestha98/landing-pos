import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { EASE_OUT } from '@/lib/motion';

type Slide = {
  title: string;
  description: string;
  image: string;
};

const SLIDES: Slide[] = [
  {
    title: 'Business Dashboard',
    description: 'Monitor your business performance.',
    image:
      'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
  {
    title: 'Product Management',
    description: 'Manage products, prices, and inventory.',
    image:
      'https://images.pexels.com/photos/4464482/pexels-photo-4464482.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
  {
    title: 'Smart POS',
    description: 'Process sales quickly and efficiently.',
    image:
      'https://images.pexels.com/photos/683039/pexels-photo-683039.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
  {
    title: 'Flexible Payments',
    description: 'Support different payment methods.',
    image:
      'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
  {
    title: 'Staff Management',
    description: 'Manage employees and weekly schedules.',
    image:
      'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
  {
    title: 'Multi-Store Management',
    description: 'Control multiple store locations.',
    image:
      'https://images.pexels.com/photos/264637/pexels-photo-264637.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
  {
    title: 'Storefront Management',
    description: 'Showcase your products online.',
    image:
      'https://images.pexels.com/photos/230039/pexels-photo-230039.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
];

const AUTOPLAY_MS = 5000;

export default function ScreenshotCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i + dir + SLIDES.length) % SLIDES.length),
    []
  );

  useEffect(() => {
    if (paused || reduce) return;
    timer.current = setInterval(() => go(1), AUTOPLAY_MS);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, reduce, go]);

  const slide = SLIDES[index];

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Product Tour"
          title={
            <>
              Take a Look <span className="text-gradient">Inside the Platform</span>
            </>
          }
          subtitle="Real screens from the tools you and your team will use every day."
        />

        <div
          className="relative mx-auto mt-14 max-w-4xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-brand-gradient-soft blur-2xl" aria-hidden />

          <div className="relative overflow-hidden rounded-3xl bg-canvas shadow-lifted ring-1 ring-slate-900/5">
            <div className="flex items-center gap-1.5 border-b border-slate-100 bg-white/90 px-5 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="ml-3 truncate font-mono text-[11px] text-muted">
                {slide.title.toLowerCase().replace(/\s+/g, '-')}.storely.app
              </span>
            </div>

            <div className="relative aspect-[16/10] bg-slate-100">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={slide.title}
                  src={slide.image}
                  alt={`${slide.title} — ${slide.description}`}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: -60 }}
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/70 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 sm:left-7">
                <p className="font-display text-lg font-bold text-white sm:text-xl">{slide.title}</p>
                <p className="text-sm text-white/80">{slide.description}</p>
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-label="Previous screenshot"
            onClick={() => go(-1)}
            className="absolute -left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-lifted ring-1 ring-slate-200 transition-all hover:bg-brand-gradient hover:text-white sm:-left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next screenshot"
            onClick={() => go(1)}
            className="absolute -right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-lifted ring-1 ring-slate-200 transition-all hover:bg-brand-gradient hover:text-white sm:-right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="mt-6 flex justify-center gap-2">
            {SLIDES.map((s, i) => (
              <button
                key={s.title}
                type="button"
                aria-label={`Go to ${s.title}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? 'w-8 bg-brand-gradient' : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
