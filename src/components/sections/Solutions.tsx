import {
  Shirt,
  Cpu,
  Apple,
  ShoppingBasket,
  Store,
  Beer,
  Package2,
  Boxes,
  Network,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';

const SOLUTIONS = [
  { icon: Beer, label: 'Convenience Stores', text: 'Fast counter service with barcode checkout and age-restricted product controls.' },
  { icon: ShoppingBasket, label: 'Mini Markets', text: 'Tight inventory control for perishables and everyday essentials.' },
  { icon: Apple, label: 'Grocery Stores', text: 'Track fresh stock, variants, and store-level performance in real time.' },
  { icon: Store, label: 'Retail Shops', text: 'Unified POS, staff scheduling, and sales reporting under one roof.' },
  { icon: Package2, label: 'Smoke Shops', text: 'Organize a wide product catalog with categories, brands, and variants.' },
  { icon: Shirt, label: 'Clothing Stores', text: 'Manage sizes and colors with product variants and saved carts.' },
  { icon: Cpu, label: 'Electronics Stores', text: 'Serial-level SKUs, pricing control, and low-stock alerts for high-value items.' },
  { icon: Boxes, label: 'Wholesale Businesses', text: 'Bulk ordering workflows with vendor purchasing and purchase tracking.' },
  { icon: Network, label: 'Multi-Location Businesses', text: 'Compare performance across every location from one dashboard.' },
];

export default function Solutions() {
  return (
    <section id="solutions" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Solutions"
          title={
            <>
              Built for Businesses of <span className="text-gradient">Every Size.</span>
            </>
          }
          subtitle="One platform that adapts to the way your retail business works — from a single storefront to many locations, from daily essentials to specialty goods."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map(({ icon: Icon, label, text }, i) => (
            <Reveal key={label} delay={(i % 3) * 0.08}>
              <div className="group h-full rounded-3xl bg-canvas p-6 ring-1 ring-slate-200/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-lifted hover:ring-brand-blue/30">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient-soft ring-1 ring-brand-blue/15 transition-all duration-300 group-hover:bg-brand-gradient">
                  <Icon className="h-5 w-5 text-brand-blue-deep transition-colors duration-300 group-hover:text-white" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">{label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
