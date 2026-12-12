import { STORE_PLANS, VENDOR_PLANS, ADDITIONAL_STORE_PRICE, type Plan } from './site';

export type PricingFeatureRow = {
  label: string;
  values: (string | boolean)[];
};

export const STORE_PLAN_IDS = STORE_PLANS.map((p) => p.name);

export const STORE_COMPARISON: PricingFeatureRow[] = [
  { label: 'Stores included', values: ['1', 'Up to 5', 'Up to 10'] },
  { label: 'User accounts', values: ['10', '50', '100'] },
  { label: 'POS access', values: [true, true, true] },
  { label: 'Inventory & product management', values: [true, true, true] },
  { label: 'Category & brand management', values: [true, true, true] },
  { label: 'Basic sales reports', values: [true, true, true] },
  { label: 'Staff management', values: [true, true, true] },
  { label: 'Vendor management', values: [true, true, true] },
  { label: 'Order management', values: [true, true, true] },
  { label: 'Attendance management', values: ['Basic', 'Reports', 'Advanced'] },
  { label: 'Advanced sales analytics', values: [false, true, true] },
  { label: 'Purchase management & vendor purchasing', values: [false, true, true] },
  { label: 'Detailed staff permissions', values: [false, true, true] },
  { label: 'Store performance comparisons', values: [false, true, true] },
  { label: 'Advanced business analytics', values: [false, false, true] },
  { label: 'Multi-location management', values: [false, false, true] },
  { label: 'Centralized inventory visibility', values: [false, false, true] },
  { label: 'Custom business configuration', values: [false, false, true] },
  { label: 'Support', values: ['Standard', 'Priority', 'Premium'] },
];

export const VENDOR_COMPARISON: PricingFeatureRow[] = [
  { label: 'Vendor accounts', values: ['1', '1', '1'] },
  { label: 'Product listings', values: ['Up to 50', 'Up to 250', 'Up to 1,000'] },
  { label: 'Product catalog', values: [true, true, true] },
  { label: 'Order management', values: [true, true, true] },
  { label: 'Basic sales tracking', values: [true, true, true] },
  { label: 'Vendor profile', values: ['Basic', 'Enhanced', 'Premium'] },
  { label: 'Featured product opportunities', values: [false, true, true] },
  { label: 'Purchase order management', values: [false, true, true] },
  { label: 'Advanced sales reports', values: [false, true, true] },
  { label: 'Store relationship management', values: [false, true, true] },
  { label: 'Advanced product management', values: [false, false, true] },
  { label: 'Advanced order analytics', values: [false, false, true] },
  { label: 'Business performance reports', values: [false, false, true] },
  { label: 'Support', values: ['Standard', 'Priority', 'Priority'] },
];

export type CalculatorResult = {
  stores: number;
  users: number;
  base: number;
  extraStores: number;
  extraUsers: number;
  total: number;
};

export function calculatePlan(plan: Plan, stores: number, users: number): CalculatorResult {
  const includedStores = planStores(plan);
  const includedUsers = planUsers(plan);

  const extraStores = Math.max(0, stores - includedStores);
  const extraUsers = Math.max(0, users - includedUsers);

  const base = plan.monthly;
  const extraStoreCost = extraStores * ADDITIONAL_STORE_PRICE;
  const extraUserCost = extraUsers * ADDITIONAL_STORE_PRICE;

  return {
    stores,
    users,
    base,
    extraStores: extraStoreCost,
    extraUsers: extraUserCost,
    total: base + extraStoreCost + extraUserCost,
  };
}

function planStores(plan: Plan): number {
  return plan.name === 'Starter' ? 5 : plan.name === 'Growth' ? 10 : 25;
}

function planUsers(plan: Plan): number {
  return plan.name === 'Starter' ? 3 : plan.name === 'Growth' ? 10 : 25;
}

export const formatUsd = (value: number, decimals = 2) =>
  value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
