import { Check, Minus, Star } from "lucide-react";
import { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";

export function PlanCard({
  name,
  blurb,
  monthly,
  yearly,
  period,
  stores,
  users,
  badge,
  featured,
  cta,
  features,
  footnote,
}: {
  name: string;
  blurb: string;
  monthly: number;
  yearly?: number;
  period: "monthly" | "yearly";
  stores: string;
  users: string;
  badge?: string;
  featured?: boolean;
  cta: string;
  features: string[];
  footnote?: string;
}) {
  const displayPrice =
    period === "yearly" && yearly !== undefined ? yearly : monthly;

  return (
    <div
      className={`relative flex h-full flex-col rounded-[1.75rem] p-7 transition-all duration-300 ${
        featured
          ? "bg-white shadow-brand-glow ring-2 ring-brand-purple/40 lg:-translate-y-3"
          : "bg-white shadow-soft ring-1 ring-slate-200/80 hover:-translate-y-1 hover:shadow-lifted"
      }`}
    >
      {badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand-gradient px-4 py-1 text-xs font-bold text-white shadow-soft">
          {badge}
        </span>
      )}

      <h3 className="font-display text-lg font-bold text-ink">{name}</h3>
      <p className="mt-1.5 min-h-[40px] text-sm leading-relaxed text-muted">
        {blurb}
      </p>

      <div className="mt-5 flex items-baseline gap-1.5">
        <span className="font-display text-4xl font-extrabold tracking-tight text-ink">
          ${displayPrice.toFixed(2)}
        </span>
        <span className="text-sm font-medium text-muted">
          {period === "yearly" && yearly !== undefined ? "/year" : "/month"}
        </span>
      </div>
      {period === "yearly" && yearly !== undefined && monthly > 0 && (
        <p className="mt-1 text-xs font-medium text-emerald-600">
          Billed yearly — save ${(monthly * 12 - yearly).toFixed(2)} (
          {Math.round((1 - yearly / (monthly * 12)) * 100)}%)
        </p>
      )}

      <div className="mt-5 space-y-1.5 rounded-2xl bg-canvas p-4 ring-1 ring-slate-100">
        <div className="flex items-center gap-2 text-sm text-ink">
          <Check className="h-4 w-4 text-brand-purple" strokeWidth={3} />
          {stores}
        </div>
        <div className="flex items-center gap-2 text-sm text-ink">
          <Check className="h-4 w-4 text-brand-blue-deep" strokeWidth={3} />
          {users}
        </div>
      </div>

      <ul className="mt-6 flex-1 space-y-2.5">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-ink/80">
            <Check
              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
              strokeWidth={3}
            />
            {f}
          </li>
        ))}
      </ul>

      {footnote && (
        <p className="mt-5 text-xs leading-relaxed text-muted">{footnote}</p>
      )}

      <a
        href="#contact"
        className={`mt-6 inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-[15px] font-semibold transition-all duration-300 ${
          featured
            ? "bg-brand-gradient text-white shadow-soft hover:shadow-lifted hover:-translate-y-0.5"
            : "bg-slate-100 text-ink ring-1 ring-slate-200 hover:bg-brand-gradient hover:text-white hover:shadow-soft"
        }`}
      >
        {cta}
      </a>
    </div>
  );
}

export function PlanToggle({
  period,
  onChange,
}: {
  period: "monthly" | "yearly";
  onChange: (p: "monthly" | "yearly") => void;
}) {
  return (
    <div className="mt-10 flex justify-center">
      <div className="inline-flex rounded-full bg-slate-100 p-1 ring-1 ring-slate-200">
        {(["monthly", "yearly"] as const).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onChange(p)}
            className={`rounded-full px-5 py-2 text-sm font-semibold capitalize transition-all duration-300 ${
              period === p
                ? "bg-white text-ink shadow-soft"
                : "text-muted hover:text-ink"
            }`}
          >
            {p}
            {p === "yearly" && (
              <span className="ml-1.5 text-xs font-bold text-emerald-600">
                −20%
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ComparisonTable({
  plans,
  rows,
  period,
  yearlyPrices,
}: {
  plans: {
    name: string;
    monthly: number;
    badge?: string;
    featured?: boolean;
  }[];
  rows: { label: string; values: (string | boolean)[] }[];
  period: "monthly" | "yearly";
  yearlyPrices?: number[];
}) {
  return (
    <div className="overflow-x-auto rounded-3xl bg-white shadow-soft ring-1 ring-slate-200/80">
      <table className="w-full min-w-[640px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-200">
            <th className="px-6 py-5 text-left font-display text-sm font-bold text-ink">
              Compare plans
            </th>
            {plans.map((plan, i) => {
              const price =
                period === "yearly" && yearlyPrices
                  ? yearlyPrices[i]
                  : plan.monthly;
              return (
                <th key={plan.name} className="relative px-4 py-5 text-center">
                  {plan.badge && (
                    <span className="mb-1 inline-block rounded-full bg-brand-gradient px-2.5 py-0.5 text-[10px] font-bold text-white">
                      {plan.badge}
                    </span>
                  )}
                  <p className="font-display text-sm font-bold text-ink">
                    {plan.name}
                  </p>
                  <p className="text-xs font-medium text-muted">
                    ${price.toFixed(2)}/mo
                    {period === "yearly" ? " · billed yearly" : ""}
                  </p>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rIdx) => (
            <tr
              key={row.label}
              className={rIdx % 2 === 0 ? "bg-canvas/60" : "bg-white"}
            >
              <td className="px-6 py-3.5 text-[13px] font-medium text-ink/80">
                {row.label}
              </td>
              {row.values.map((value, i) => (
                <td key={i} className="px-4 py-3.5 text-center">
                  <Cell value={value} featured={plans[i]?.featured} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Cell({
  value,
  featured,
}: {
  value: string | boolean;
  featured?: boolean;
}) {
  if (value === true) {
    return (
      <span
        className={`inline-flex h-5 w-5 items-center justify-center rounded-full ${
          featured ? "bg-brand-purple/15" : "bg-emerald-100"
        }`}
      >
        <Check
          className={`h-3 w-3 ${featured ? "text-brand-purple" : "text-emerald-600"}`}
          strokeWidth={3}
        />
      </span>
    );
  }
  if (value === false) {
    return <Minus className="mx-auto h-4 w-4 text-slate-300" />;
  }
  return <span className="text-[13px] font-medium text-ink/80">{value}</span>;
}

export function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating
              ? "fill-amber-400 text-amber-400"
              : "fill-slate-200 text-slate-200"
          }`}
        />
      ))}
    </div>
  );
}

export function PricingNote({ children }: { children: ReactNode }) {
  return (
    <Reveal>
      <p className="mx-auto mt-10 max-w-2xl rounded-2xl bg-brand-blue/5 px-5 py-4 text-center text-xs leading-relaxed text-muted ring-1 ring-brand-blue/15">
        {children}
      </p>
    </Reveal>
  );
}
