import {
  ArrowLeftRight,
  BadgeCheck,
  Store,
  UserRound,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';

const POINTS = [
  {
    icon: Store,
    title: 'For Store Owners',
    text: 'One subscription covers your stores, POS, inventory, staff, and online storefront. Add more stores and users as you grow with simple add-ons.',
  },
  {
    icon: BadgeCheck,
    title: 'For Vendors',
    text: 'A separate vendor subscription puts your catalog in front of retailers on the platform, with tools to manage orders and grow wholesale sales.',
  },
  {
    icon: ArrowLeftRight,
    title: 'One Connected Ecosystem',
    text: 'Stores buy from vendors, vendors sell to stores — purchases, orders, and inventory stay in sync for both sides of the marketplace.',
  },
];

export default function StoreOwners() {
  return (
    <div>
      <SectionHeading
        eyebrow="Two Sides, One Platform"
        title={
          <>
            Built for Store Owners <span className="text-gradient">and Vendors Alike</span>
          </>
        }
        subtitle="Whether you run stores or supply them, there is a subscription made for the way you work."
      />
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {POINTS.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.1}>
            <div className="h-full rounded-3xl bg-white p-6 shadow-soft ring-1 ring-slate-200/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-lifted">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gradient">
                <Icon className="h-5 w-5 text-white" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
