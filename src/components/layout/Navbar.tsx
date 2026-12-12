import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import Button from '@/components/ui/Button';
import { NAV_LINKS, BRAND_NAME } from '@/config/site';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-slate-200/70 bg-white/85 shadow-soft backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between lg:h-[72px]">
        <Logo />

        <div className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-[14px] font-medium text-ink/80 transition-colors hover:bg-slate-100 hover:text-brand-blue-deep"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 xl:flex">
          <a
            href="#contact"
            className="rounded-full px-4 py-2 text-[14px] font-semibold text-ink transition-colors hover:text-brand-blue-deep"
          >
            Login
          </a>
          <Button href="#pricing" className="!px-5 !py-2.5 !text-sm">
            Get Started
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-xl text-ink transition-colors hover:bg-slate-100 xl:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="border-t border-slate-100 bg-white/95 backdrop-blur-xl xl:hidden"
          >
            <div className="container-x flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={reduce ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.25 }}
                  className="rounded-xl px-4 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-slate-100 hover:text-brand-blue-deep"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="mt-3 flex flex-col gap-2.5 px-1 pb-2">
                <Button href="#contact" variant="secondary" onClick={() => setOpen(false)}>
                  Login
                </Button>
                <Button href="#pricing" onClick={() => setOpen(false)}>
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
              <p className="pt-2 text-center text-xs text-muted">
                {BRAND_NAME} — one platform for your entire business
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
