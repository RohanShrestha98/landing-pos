import { Award, HeartHandshake, Target } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { BRAND_NAME } from '@/config/site';

const PILLARS = [
  {
    icon: Target,
    title: 'Our Mission',
    text: 'Simplify retail business operations by connecting store management, POS, inventory, employees, attendance, vendors, purchasing, orders, e-commerce, and sales analytics in one platform.',
  },
  {
    icon: HeartHandshake,
    title: 'Our Approach',
    text: 'We build for the people behind the counter — tools that are powerful underneath but simple on the surface, for owners, staff, and vendors alike.',
  },
  {
    icon: Award,
    title: 'Our Commitment',
    text: 'A platform that keeps improving with the businesses that run on it, with plans and features shaped by real retail workflows.',
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="About Us"
          title={
            <>
              Helping Businesses Work Smarter <span className="text-gradient">and Grow Faster.</span>
            </>
          }
          subtitle={`${BRAND_NAME} exists to give independent retailers the kind of connected tooling that used to be reserved for large chains — one platform where every part of the operation finally talks to every other part.`}
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.1}>
              <div className="h-full rounded-3xl bg-white p-7 shadow-soft ring-1 ring-slate-200/80">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gradient">
                  <Icon className="h-5 w-5 text-white" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-12 overflow-hidden rounded-[2rem] bg-ink shadow-lifted">
            <div className="grid gap-8 p-8 sm:p-12 lg:grid-cols-[auto_1fr] lg:items-center">
              <div className="flex items-center gap-5">
                <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-brand-gradient font-display text-3xl font-extrabold text-white">
                  ?
                </span>
                <div className="lg:hidden">
                  <p className="font-display text-lg font-bold text-white">Founder Story</p>
                  <p className="text-xs text-white/60">Editable placeholder</p>
                </div>
              </div>
              <div>
                <div className="hidden items-center gap-3 lg:flex">
                  <p className="font-display text-lg font-bold text-white">Founder Story</p>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/70 ring-1 ring-white/15">
                    Editable placeholder
                  </span>
                </div>
                <p className="mt-3 leading-relaxed text-white/70">
                  [Founder name] started {BRAND_NAME} after seeing firsthand how much of a
                  retailer's week disappears into disconnected tools. [Company background — add
                  your story here.] Today, the platform brings stores and vendors together in one
                  connected ecosystem. [Add your company history, milestones, and vision here.]
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
