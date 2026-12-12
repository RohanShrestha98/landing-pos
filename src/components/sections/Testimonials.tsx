import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Info } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { StarRating } from '@/components/pricing/PlanPieces';
import { TESTIMONIALS } from '@/config/site';
import { EASE_OUT } from '@/lib/motion';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i + dir + TESTIMONIALS.length) % TESTIMONIALS.length),
    []
  );

  useEffect(() => {
    const id = setInterval(() => go(1), 7000);
    return () => clearInterval(id);
  }, [go]);

  const t = TESTIMONIALS[index];

  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <>
              Businesses Deserve <span className="text-gradient">Better Tools.</span>
            </>
          }
          subtitle="We are collecting feedback from real customers. The quotes below are clearly labeled samples until genuine reviews come in."
        />

        <div className="relative mx-auto mt-14 max-w-3xl">
          <div className="pointer-events-none absolute -inset-5 rounded-[2.5rem] bg-brand-gradient-soft blur-2xl" aria-hidden />

          <div className="relative overflow-hidden rounded-3xl bg-white p-8 shadow-lifted ring-1 ring-slate-200/80 sm:p-10">
            <div className="absolute right-6 top-6 flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-600 ring-1 ring-amber-200/70">
              <Info className="h-3 w-3" />
              Sample placeholder
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={index}
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: -40 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
              >
                <StarRating rating={t.rating} />
                <blockquote className="mt-5 text-lg leading-relaxed text-ink/85">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-4">
                  <img
                    src={t.image}
                    alt="Sample reviewer avatar"
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-brand-blue/20"
                    loading="lazy"
                  />
                  <div>
                    <p className="font-display text-sm font-bold text-ink">{t.name}</p>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => go(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-soft ring-1 ring-slate-200 transition-all hover:bg-brand-gradient hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index ? 'w-7 bg-brand-gradient' : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => go(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-soft ring-1 ring-slate-200 transition-all hover:bg-brand-gradient hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
