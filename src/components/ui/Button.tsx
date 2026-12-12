import type { ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'white';

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  onClick?: () => void;
};

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/50 focus-visible:ring-offset-2';

const variants: Record<Variant, string> = {
  primary:
    'bg-brand-gradient text-white shadow-soft hover:shadow-lifted hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'bg-white text-ink border border-slate-200 shadow-soft hover:border-brand-blue/40 hover:text-brand-blue-deep hover:-translate-y-0.5',
  ghost: 'text-ink hover:text-brand-blue-deep',
  white:
    'bg-white text-brand-purple-deep shadow-lifted hover:-translate-y-0.5 hover:bg-slate-50',
};

const sizes = 'px-6 py-3 text-[15px]';

export default function Button({
  children,
  href,
  variant = 'primary',
  className = '',
  onClick,
}: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${sizes} ${className}`;

  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
