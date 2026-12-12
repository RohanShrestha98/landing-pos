import { ArrowRight, Store, Truck } from 'lucide-react';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import { MiniStatCard } from '@/components/ui/FloatingCards';

export default function FinalCta() {
  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-gradient px-8 py-16 text-center shadow-brand-glow sm:px-12 sm:py-20">
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden
            >
              <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-brand-purple-deep/40 blur-3xl" />
            </div>

            <div className="pointer-events-none absolute left-6 top-10 hidden animate-float-slow lg:block">
              <MiniStatCard
                label="Today's revenue"
                value="$3,248"
                icon={<Store className="h-4 w-4" />}
              />
            </div>
            <div className="pointer-events-none absolute bottom-10 right-6 hidden animate-float-slower lg:block">
              <MiniStatCard
                label="New purchase order"
                value="PO #4821"
                icon={<Truck className="h-4 w-4" />}
              />
            </div>

            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
                Your Business. Your Stores. One Powerful Platform.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-white/80">
                Take control of your business operations, simplify your daily work, and build a
                smarter way to grow.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Button href="#pricing" variant="white">
                  Start Your Journey
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  href="#vendor-pricing"
                  variant="ghost"
                  className="!text-white hover:!text-white"
                >
                  Become a Vendor
                  <Truck className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
