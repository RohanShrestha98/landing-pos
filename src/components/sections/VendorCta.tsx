import { ArrowRight, Package, ShoppingCart, Store } from 'lucide-react';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import VendorMockup from '@/components/mockups/VendorMockup';

const STEPS = [
  { icon: Package, text: 'List your products and set wholesale pricing' },
  { icon: Store, text: 'Get discovered by stores browsing the marketplace' },
  { icon: ShoppingCart, text: 'Receive, manage, and fulfill purchase orders' },
];

export default function VendorCta() {
  return (
    <section id="become-a-vendor" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-ink shadow-lifted">
            <div className="pointer-events-none absolute inset-0" aria-hidden>
              <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-blue/30 blur-3xl" />
              <div className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-brand-purple/30 blur-3xl" />
            </div>

            <div className="relative grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
              <div>
                <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/85 ring-1 ring-white/15">
                  For Vendors
                </span>
                <h2 className="mt-5 font-display text-3xl font-bold leading-[1.2] tracking-tight text-white sm:text-4xl">
                  Sell to Stores Across the Platform.{' '}
                  <span className="text-gradient">Become a Vendor.</span>
                </h2>
                <p className="mt-4 max-w-lg leading-relaxed text-white/70">
                  Vendor subscriptions are separate from store-owner subscriptions. Pick a vendor
                  package, publish your catalog, and start receiving purchase orders from
                  businesses already using the platform.
                </p>

                <ul className="mt-7 space-y-3">
                  {STEPS.map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-center gap-3 text-sm text-white/85">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
                        <Icon className="h-4 w-4 text-white" />
                      </span>
                      {text}
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-wrap gap-4">
                  <Button href="#vendor-pricing" variant="white">
                    Become a Vendor
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button
                    href="#vendor-pricing"
                    variant="ghost"
                    className="!text-white/85 hover:!text-white"
                  >
                    See Vendor Pricing
                  </Button>
                </div>
              </div>

              <div className="relative">
                <div
                  className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-brand-purple/25 blur-3xl"
                  aria-hidden
                />
                <div className="relative">
                  <VendorMockup />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
