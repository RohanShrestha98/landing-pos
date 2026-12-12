import { motion, useReducedMotion } from 'framer-motion';
import {
  CalendarCheck,
  PlusCircle,
  Rocket,
  UserPlus,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { EASE_OUT } from '@/lib/motion';

const STEPS = [
  {
    icon: UserPlus,
    title: 'Create Your Account',
    text: 'Sign up and choose your subscription.',
  },
  {
    icon: PlusCircle,
    title: 'Set Up Your Stores',
    text: 'Add stores, products, vendors, and employees.',
  },
  {
    icon: CalendarCheck,
    title: 'Manage Your Business',
    text: 'Start selling, managing inventory, tracking attendance, and processing orders.',
  },
  {
    icon: Rocket,
    title: 'Grow Your Business',
    text: 'Analyze performance, add more stores, and expand your operations.',
  },
];

export default function HowItWorks() {
  const reduce = useReducedMotion();

  return (
    <section id="how-it-works" className="relative overflow-hidden py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 h-72 -translate-y-1/2 bg-brand-gradient-soft blur-3xl"
        aria-hidden
      />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="How It Works"
          title={
            <>
              Up and Running in <span className="text-gradient">Four Simple Steps</span>
            </>
          }
          subtitle="No complicated setup. From sign-up to selling in an afternoon."
        />

        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-[52px] hidden h-0.5 lg:block" aria-hidden>
            <motion.div
              className="h-full bg-brand-gradient"
              initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: EASE_OUT, delay: 0.3 }}
              style={{ transformOrigin: 'left' }}
            />
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                initial={reduce ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, ease: EASE_OUT, delay: i * 0.15 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative">
                  <span className="relative z-10 flex h-[104px] w-[104px] items-center justify-center rounded-[2rem] bg-white shadow-lifted ring-1 ring-slate-900/5">
                    <Icon className="h-9 w-9 text-brand-blue-deep" strokeWidth={1.8} />
                  </span>
                  <span className="absolute -right-2 -top-2 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-brand-gradient font-display text-xs font-bold text-white shadow-soft">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 max-w-[26ch] text-sm leading-relaxed text-muted">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
