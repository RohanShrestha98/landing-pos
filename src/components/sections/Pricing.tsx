import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import {
  STORE_PLANS,
  PRICING_NOTE,
  VENDOR_PLANS,
  type Plan,
} from "@/config/site";
import {
  STORE_COMPARISON,
  VENDOR_COMPARISON,
  calculatePlan,
  formatUsd,
} from "@/config/pricing";
import {
  PlanCard,
  PlanToggle,
  ComparisonTable,
  PricingNote,
} from "@/components/pricing/PlanPieces";
import StoreOwners from "./StoreOwners";

function useYearly(plan: Plan, period: "monthly" | "yearly") {
  return useMemo(
    () =>
      period === "yearly"
        ? Number((plan.monthly * 12 * 0.8).toFixed(2))
        : undefined,
    [plan, period],
  );
}

function PricingCards({
  plans,
  period,
}: {
  plans: Plan[];
  period: "monthly" | "yearly";
}) {
  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-3 lg:gap-6 xl:gap-8">
      {plans.map((plan, i) => (
        <Reveal key={plan.name} delay={i * 0.1} className="h-full">
          <PlanCard
            name={plan.name}
            blurb={plan.blurb}
            monthly={plan.monthly}
            yearly={useYearly(plan, period)}
            period={period}
            stores={plan.stores}
            users={plan.users}
            badge={plan.badge}
            featured={plan.featured}
            cta={plan.cta}
            features={plan.features}
            footnote={plan.footnote}
          />
        </Reveal>
      ))}
    </div>
  );
}

export default function Pricing() {
  const [storePeriod, setStorePeriod] = useState<"monthly" | "yearly">(
    "monthly",
  );
  const [vendorPeriod, setVendorPeriod] = useState<"monthly" | "yearly">(
    "monthly",
  );

  return (
    <section id="pricing" className="scroll-mt-20 py-20 sm:py-28">
      <div className="container-x">
        <div id="store-pricing">
          <SectionHeading
            eyebrow="Pricing"
            title={
              <>
                Simple Plans for{" "}
                <span className="text-gradient">Store Owners</span>
              </>
            }
            subtitle="Start with what you need today and scale as your business grows. Every plan includes the tools to run your daily operations."
          />

          <PlanToggle period={storePeriod} onChange={setStorePeriod} />
          <PricingCards plans={STORE_PLANS} period={storePeriod} />

          <Reveal delay={0.15}>
            <div className="mt-16">
              <ComparisonTable
                plans={STORE_PLANS.map((p) => ({
                  name: p.name,
                  monthly: p.monthly,
                  badge: p.badge,
                  featured: p.featured,
                }))}
                rows={STORE_COMPARISON}
                period={storePeriod}
                yearlyPrices={STORE_PLANS.map((p) =>
                  Number((p.monthly * 12 * 0.8).toFixed(2)),
                )}
              />
            </div>
          </Reveal>
        </div>

        {/* <div className="mt-24">
          <StoreCalculator />
        </div> */}
      </div>
    </section>
  );
}

function StoreCalculator() {
  const [planName, setPlanName] = useState("Growth");
  const [stores, setStores] = useState(5);
  const [users, setUsers] = useState(3);

  const plan = STORE_PLANS.find((p) => p.name === planName) ?? STORE_PLANS[0];
  const result = calculatePlan(plan, stores, users);

  const includedStores =
    plan.name === "Starter" ? 5 : plan.name === "Growth" ? 10 : 25;
  const includedUsers =
    plan.name === "Starter" ? 3 : plan.name === "Growth" ? 10 : 25;

  return (
    <Reveal>
      <div className="overflow-hidden rounded-[2rem] bg-white shadow-lifted ring-1 ring-slate-200/80">
        <div className="grid lg:grid-cols-[1.2fr_1fr]">
          <div className="p-8 sm:p-10">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient">
                <Calculator className="h-5 w-5 text-white" />
              </span>
              <h3 className="font-display text-xl font-bold text-ink">
                Estimate Your Plan
              </h3>
            </div>
            <p className="mt-2 text-sm text-muted">
              Choose a plan and slide to your store and user counts to see the
              estimated monthly cost.
            </p>

            <div className="mt-6 flex gap-2">
              {STORE_PLANS.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  aria-pressed={planName === p.name}
                  onClick={() => setPlanName(p.name)}
                  className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    planName === p.name
                      ? "bg-brand-gradient text-white shadow-soft"
                      : "bg-canvas text-muted ring-1 ring-slate-200 hover:text-ink"
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>

            <div className="mt-8 space-y-7">
              <Slider
                label="Stores"
                value={stores}
                min={1}
                max={25}
                included={includedStores}
                onChange={setStores}
              />
              <Slider
                label="Users"
                value={users}
                min={1}
                max={25}
                included={includedUsers}
                onChange={setUsers}
              />
            </div>

            <p className="mt-8 text-xs leading-relaxed text-muted">
              Estimate only. Additional stores cost $4.99/month each; additional
              users are available as a configurable paid add-on. Final pricing
              can be tailored to your business.
            </p>
          </div>

          <div className="relative flex flex-col justify-center overflow-hidden bg-brand-gradient p-8 text-white sm:p-10">
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl"
              aria-hidden
            />
            <p className="text-sm font-medium uppercase tracking-widest text-white/70">
              Estimated monthly cost
            </p>
            <p className="mt-3 font-display text-5xl font-extrabold tracking-tight">
              {formatUsd(result.total)}
            </p>
            <p className="mt-1 text-sm text-white/75">
              {plan.name} plan · {stores} {stores === 1 ? "store" : "stores"} ·{" "}
              {users} {users === 1 ? "user" : "users"}
            </p>

            <div className="mt-8 space-y-2.5 text-sm">
              <div className="flex justify-between text-white/85">
                <span>{plan.name} base</span>
                <span>{formatUsd(result.base)}</span>
              </div>
              {result.extraStores > 0 && (
                <div className="flex justify-between text-white/85">
                  <span>
                    Additional stores ({Math.max(0, stores - includedStores)} ×
                    $4.99)
                  </span>
                  <span>{formatUsd(result.extraStores)}</span>
                </div>
              )}
              {result.extraUsers > 0 && (
                <div className="flex justify-between text-white/85">
                  <span>Additional users add-on</span>
                  <span>{formatUsd(result.extraUsers)}</span>
                </div>
              )}
            </div>

            <a
              href="#contact"
              className="mt-9 inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3 text-[15px] font-semibold text-brand-purple-deep transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-lifted"
            >
              Start Your Free Journey
            </a>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  included,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  included: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-ink">{label}</span>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            value > included
              ? "bg-amber-50 text-amber-600"
              : "bg-emerald-50 text-emerald-600"
          }`}
        >
          {value} selected · {included} included
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
        className="mt-3 w-full accent-brand-blue"
      />
    </div>
  );
}
