import {
  Boxes,
  Globe,
  Store,
  ShoppingCart,
  Users,
  Truck,
} from 'lucide-react';
import Reveal from '@/components/ui/Reveal';

const INDICATORS = [
  { icon: Store, label: 'Multi-Store Support' },
  { icon: ShoppingCart, label: 'Real-Time Sales Tracking' },
  { icon: Boxes, label: 'Inventory Control' },
  { icon: Users, label: 'Employee Management' },
  { icon: Truck, label: 'Vendor Management' },
  { icon: Globe, label: 'Online Store Integration' },
];

export default function TrustBar() {
  return (
    <section className="relative border-y border-slate-200/70 bg-white py-12">
      <div className="container-x">
        <Reveal>
          <h2 className="text-center font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
            Everything Your Business Needs.{' '}
            <span className="text-gradient">One Connected Platform.</span>
          </h2>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
          {INDICATORS.map(({ icon: Icon, label }, i) => (
            <Reveal key={label} delay={i * 0.06}>
              <div className="group flex flex-col items-center gap-2 text-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gradient-soft ring-1 ring-brand-blue/15 transition-all duration-300 group-hover:bg-brand-gradient group-hover:shadow-soft">
                  <Icon className="h-5 w-5 text-brand-blue-deep transition-colors duration-300 group-hover:text-white" />
                </span>
                <span className="text-[13px] font-medium leading-snug text-ink/75">{label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
