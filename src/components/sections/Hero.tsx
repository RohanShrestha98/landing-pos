import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Bell,
  Boxes,
  Check,
  CreditCard,
  ShoppingCart,
  Sparkles,
  Store,
  Users,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import DashboardMockup from '@/components/mockups/DashboardMockup';
import { EASE_OUT } from '@/lib/motion';

const TRUST = [
  { icon: Store, label: 'Multi-Store Management' },
  { icon: Boxes, label: 'Smart Inventory' },
  { icon: ShoppingCart, label: 'Powerful POS' },
  { icon: Users, label: 'Employee Management' },
];

export default function Hero() {
  const reduce = useReducedMotion();

  const enter = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 32 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, ease: EASE_OUT, delay },
        };

  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-40">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-brand-gradient-soft blur-3xl" />
        <div className="absolute -left-32 top-40 h-80 w-80 rounded-full bg-brand-blue/10 blur-3xl" />
        <div className="absolute -right-24 top-64 h-80 w-80 rounded-full bg-brand-purple/10 blur-3xl" />
      </div>

      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
          <div className="max-w-xl">
            <motion.div {...enter(0)}>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-brand-blue-deep shadow-soft ring-1 ring-brand-blue/20">
                <Sparkles className="h-3.5 w-3.5 text-brand-purple" />
                The all-in-one platform for retail
              </span>
            </motion.div>

            <motion.h1
              {...enter(0.1)}
              className="mt-6 font-display text-[2.5rem] font-extrabold leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]"
            >
              Run Your Entire Business From{' '}
              <span className="text-gradient">One Powerful Platform.</span>
            </motion.h1>

            <motion.p {...enter(0.2)} className="mt-6 text-lg leading-relaxed text-muted">
              Manage your stores, inventory, employees, vendors, sales, and online business from
              one intelligent platform. Everything you need to grow your business, all in one
              place.
            </motion.p>

            <motion.div {...enter(0.3)} className="mt-8 flex flex-wrap items-center gap-4">
              <Button href="#pricing">
                Start Your Free Journey
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="#features" variant="secondary">
                Explore Features
              </Button>
            </motion.div>

            <motion.div
              {...enter(0.4)}
              className="mt-10 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-x-6"
            >
              {TRUST.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100">
                    <Check className="h-3 w-3 text-emerald-600" strokeWidth={3} />
                  </span>
                  <span className="text-sm font-medium text-ink/80">{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="relative lg:pl-6">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 48, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.25 }}
              className="relative"
            >
              <div
                className="pointer-events-none absolute -inset-8 rounded-[2.5rem] bg-brand-gradient opacity-25 blur-3xl"
                aria-hidden
              />
              <div className="relative">
                <DashboardMockup />
              </div>

              <motion.div
                {...(reduce
                  ? {}
                  : { animate: { y: [0, -10, 0] }, transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' } })}
                className="absolute -left-4 top-10 hidden items-center gap-2.5 rounded-2xl bg-white/90 p-3 shadow-lifted ring-1 ring-slate-900/5 backdrop-blur md:flex lg:-left-10"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100">
                  <Bell className="h-5 w-5 text-emerald-600" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-ink">New order received</p>
                  <p className="text-[11px] text-muted">Downtown Market · just now</p>
                </div>
              </motion.div>

              <motion.div
                {...(reduce
                  ? {}
                  : { animate: { y: [0, 10, 0] }, transition: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 } })}
                className="absolute -bottom-5 right-2 hidden items-center gap-2.5 rounded-2xl bg-white/90 p-3 shadow-lifted ring-1 ring-slate-900/5 backdrop-blur md:flex lg:-right-6"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-blue/10">
                  <CreditCard className="h-5 w-5 text-brand-blue-deep" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-ink">Payment processed</p>
                  <p className="text-[11px] text-muted">$248.60 · split payment</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
