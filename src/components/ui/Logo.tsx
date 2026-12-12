import { Store } from 'lucide-react';
import { BRAND_NAME } from '@/config/site';

type LogoProps = {
  dark?: boolean;
};

export default function Logo({ dark = false }: LogoProps) {
  return (
    <a href="#home" className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient shadow-soft">
        <Store className="h-5 w-5 text-white" strokeWidth={2.2} />
      </span>
      <span
        className={`font-display text-xl font-bold tracking-tight ${
          dark ? 'text-white' : 'text-ink'
        }`}
      >
        {BRAND_NAME}
      </span>
    </a>
  );
}
