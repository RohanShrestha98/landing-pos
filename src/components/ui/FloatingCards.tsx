import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_OUT } from '@/lib/motion';

type FloatingCardsProps = {
  cards: ReactNode[];
  className?: string;
};

export default function FloatingCards({ cards, className = '' }: FloatingCardsProps) {
  const reduce = useReducedMotion();

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-visible ${className}`} aria-hidden>
      {cards.map((card, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ top: `${14 + i * 34}%`, [i % 2 === 0 ? 'left' : 'right']: `${i % 2 === 0 ? '-2%' : '-2%'}` }}
          {...(reduce
            ? {}
            : {
                animate: { y: [0, i % 2 === 0 ? -12 : 10, 0] },
                transition: { duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 },
              })}
        >
          {card}
        </motion.div>
      ))}
    </div>
  );
}

export function MiniStatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: ReactNode;
}) {
  return (
    <div className="flex items-center gap-2.5 rounded-2xl bg-white/90 p-3 shadow-lifted ring-1 ring-slate-900/5 backdrop-blur">
      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-gradient text-white">
        {icon}
      </span>
      <div>
        <p className="text-[11px] font-medium text-muted">{label}</p>
        <p className="font-display text-sm font-bold text-ink">{value}</p>
      </div>
    </div>
  );
}

export const floatIn = {
  initial: { opacity: 0, scale: 0.9 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: EASE_OUT },
};
