import {
  Boxes,
  Eye,
  Network,
  Rocket,
  Layers,
  Smile,
  Sparkles,
  Store,
  Users,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';

const BENEFITS = [
  { icon: Layers, title: 'All-in-One Platform', text: 'POS, inventory, staff, vendors, and e-commerce — no duct-taped tools.' },
  { icon: Smile, title: 'Easy-to-Use Interface', text: 'Clean screens your team can learn in a single shift.' },
  { icon: Store, title: 'Multi-Store Support', text: 'Run one location or twenty-five, all from the same account.' },
  { icon: Eye, title: 'Better Business Visibility', text: 'Dashboards and reports that turn raw sales into decisions.' },
  { icon: Boxes, title: 'Organized Inventory', text: 'Every SKU, barcode, and stock count tracked per store.' },
  { icon: Users, title: 'Smarter Employee Management', text: 'Roles, schedules, attendance, and hours without spreadsheets.' },
  { icon: Network, title: 'Connected Vendor Ecosystem', text: 'Buy from vendors and restock without leaving the platform.' },
  { icon: Rocket, title: 'Business Growth Tools', text: 'Analytics, comparisons, and e-commerce to grow on purpose.' },
  { icon: Sparkles, title: 'Flexible Subscription Plans', text: 'Plans and add-ons that scale with the business you run.' },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-white py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why Choose Us"
          title={
            <>
              More Than a POS.{' '}
              <span className="text-gradient">Your Complete Business Partner.</span>
            </>
          }
          subtitle="Everything on this page works together, so nothing about running your business falls through the cracks."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.08}>
              <div className="group h-full rounded-3xl bg-canvas p-6 ring-1 ring-slate-200/80 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lifted hover:ring-brand-blue/30">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gradient-soft ring-1 ring-brand-blue/15 transition-all duration-300 group-hover:bg-brand-gradient">
                  <Icon className="h-5 w-5 text-brand-blue-deep transition-colors duration-300 group-hover:text-white" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-ink">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
