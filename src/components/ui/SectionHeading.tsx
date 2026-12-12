import { ReactNode } from 'react';
import Reveal from '@/components/ui/Reveal';

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  dark?: boolean;
  align?: 'center' | 'left';
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  dark = false,
  align = 'center',
}: SectionHeadingProps) {
  const alignCls = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${alignCls}`}>
      {eyebrow && (
        <Reveal>
          <span
            className={`inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest ${
              dark
                ? 'bg-white/10 text-white/85 ring-1 ring-white/15'
                : 'bg-brand-blue/8 text-brand-blue-deep ring-1 ring-brand-blue/15'
            }`}
          >
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2
          className={`font-display text-3xl font-bold leading-[1.2] tracking-tight sm:text-4xl lg:text-[2.75rem] ${
            dark ? 'text-white' : 'text-ink'
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.1}>
          <p
            className={`text-base leading-relaxed sm:text-lg ${dark ? 'text-white/70' : 'text-muted'}`}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
