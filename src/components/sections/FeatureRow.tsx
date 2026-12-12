import { ReactNode } from 'react';
import { Check } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';

type Feature = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  visual: ReactNode;
  reverse?: boolean;
};

export default function FeatureRow({ feature }: { feature: Feature }) {
  const { eyebrow, title, description, bullets, visual, reverse } = feature;

  return (
    <div
      id={feature.id}
      className="grid items-center gap-10 scroll-mt-28 lg:grid-cols-2 lg:gap-16"
    >
      <Reveal className={reverse ? 'lg:order-2' : ''}>
        <div>
          <span className="inline-flex items-center rounded-full bg-brand-gradient-soft px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-brand-purple ring-1 ring-brand-purple/20">
            {eyebrow}
          </span>
          <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {title}
          </h3>
          <p className="mt-3 leading-relaxed text-muted">{description}</p>
          <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-2 text-sm text-ink/80">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-blue/10">
                  <Check className="h-3 w-3 text-brand-blue-deep" strokeWidth={3} />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
      <Reveal delay={0.12} className={reverse ? 'lg:order-1' : ''}>
        <div className="relative">
          <div
            className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-brand-gradient-soft blur-2xl"
            aria-hidden
          />
          <div className="relative">{visual}</div>
        </div>
      </Reveal>
    </div>
  );
}

export type { Feature };
