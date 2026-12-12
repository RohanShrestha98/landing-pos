import { SectionHeading } from '@/components/ui';
import FeatureRow from './FeatureRow';
import { PosVisual } from '@/components/mockups/PosVisual';
import { MultiStoreVisual } from '@/components/mockups/MultiStoreVisual';
import { InventoryVisual } from '@/components/mockups/InventoryVisual';
import { StaffVisual } from '@/components/mockups/StaffVisual';
import { AttendanceVisual } from '@/components/mockups/AttendanceVisual';
import { VendorMarketplaceVisual } from '@/components/mockups/VendorMarketplaceVisual';
import { OrdersVisual } from '@/components/mockups/OrdersVisual';
import { ReportsVisual } from '@/components/mockups/ReportsVisual';
import { EcommerceVisual } from '@/components/mockups/EcommerceVisual';
import VendorMockup from '@/components/mockups/VendorMockup';

const FEATURES = [
  {
    id: 'pos',
    eyebrow: 'Point of Sale',
    title: 'A POS Built for Speed at the Counter',
    description:
      'Ring up sales in seconds with a checkout designed for busy retail days — scanning, searching, discounts, taxes, and payments all flow together.',
    bullets: [
      'Fast product checkout & barcode scanning',
      'Product search and variants',
      'Cart management & quantity adjustments',
      'Discounts and tax calculations',
      'Cash, card, and split payments',
      'Checkout summaries & saved carts',
    ],
    visual: <PosVisual />,
  },
  {
    id: 'stores',
    eyebrow: 'Multi-Store Management',
    title: 'Every Location, One Account',
    description:
      'Open as many locations as your business needs and manage them side by side, each with its own products, staff, sales, and profile.',
    bullets: [
      'Create and manage store locations',
      'Store-specific products, staff, and sales',
      'Store profiles, opening hours, and websites',
      'Store performance tracking',
    ],
    visual: <MultiStoreVisual />,
    reverse: true,
  },
  {
    id: 'inventory',
    eyebrow: 'Inventory Management',
    title: 'Know Your Stock, Down to the Last SKU',
    description:
      'Products, variants, pricing, barcodes, and stock levels stay in sync across every store, with low-stock tracking that flags items before they run out.',
    bullets: [
      'Products, categories, brands & variants',
      'SKU, barcode, and image management',
      'Cost price, selling price, stock quantity',
      'Low-stock tracking & store-specific inventory',
    ],
    visual: <InventoryVisual />,
  },
  {
    id: 'staff',
    eyebrow: 'Employee Management',
    title: 'Your Whole Team, Organized',
    description:
      'Onboard staff, assign roles and stores, configure hourly pay, and build weekly shift schedules — with activity monitoring built in.',
    bullets: [
      'Employees, roles & permissions',
      'Staff profiles & store assignments',
      'Pay-per-hour configuration',
      'Weekly shift scheduling',
      'Attendance & working-hour tracking',
      'Staff activity monitoring',
    ],
    visual: <StaffVisual />,
    reverse: true,
  },
  {
    id: 'attendance',
    eyebrow: 'Attendance Management',
    title: 'Clock-Ins, Shifts, and Reports',
    description:
      'Employees clock in and out from the platform while you get a clear record of hours, late arrivals, and schedules for every location.',
    bullets: [
      'Employee clock-in & clock-out',
      'Daily attendance & working hours',
      'Attendance history & reports',
      'Late arrival tracking & shift schedules',
    ],
    visual: <AttendanceVisual />,
  },
  {
    id: 'vendors',
    eyebrow: 'Vendor Management',
    title: 'Your Supply Side, Connected',
    description:
      'Vendors are a core part of the ecosystem. Keep profiles, contacts, catalogs, and purchase history organized — and subscribe vendors who want to sell through the platform.',
    bullets: [
      'Vendor profiles & contact information',
      'Vendor product catalogs & specific products',
      'Vendor subscriptions',
      'Vendor purchase history',
    ],
    visual: <VendorMockup />,
    reverse: true,
  },
  {
    id: 'buy-from-vendors',
    eyebrow: 'Buy From Vendors',
    title: 'Restock Directly From the Marketplace',
    description:
      'Browse vendors, compare products and prices, and place purchase orders without leaving the platform — then track every delivery in.',
    bullets: [
      'Browse vendors & explore products',
      'Compare products and prices',
      'Place & track purchase orders',
      'Reorder and manage incoming inventory',
    ],
    visual: <VendorMarketplaceVisual />,
  },
  {
    id: 'orders',
    eyebrow: 'Orders Management',
    title: 'Every Order in Its Place',
    description:
      'Keep pending, processing, and completed orders organized with full details and history for every sale, in-store or online.',
    bullets: [
      'Manage customer orders & status',
      'Organize pending & completed orders',
      'View order details',
      'Manage order history',
    ],
    visual: <OrdersVisual />,
    reverse: true,
  },
  {
    id: 'reports',
    eyebrow: 'Sales Reports & Analytics',
    title: 'See Exactly How the Business Is Doing',
    description:
      'Revenue, sales history, and product performance roll up into dashboards you can actually act on — per store and across the business.',
    bullets: [
      'Total sales & revenue tracking',
      'Store-wise sales & product performance',
      'Sales history & reports',
      'Business performance dashboard',
    ],
    visual: <ReportsVisual />,
  },
  {
    id: 'ecommerce',
    eyebrow: 'E-commerce Website',
    title: 'An Online Storefront, Connected to Your Store',
    description:
      'Give your business an online presence that stays in sync with your management system — catalog, branding, store info, and online orders included.',
    bullets: [
      'Online store with product catalog',
      'Images, descriptions & availability',
      'Store branding, hours & contact info',
      'Online orders in your dashboard',
    ],
    visual: <EcommerceVisual />,
    reverse: true,
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-20 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Features"
          title={
            <>
              Powerful Tools. <span className="text-gradient">One Complete Business Solution.</span>
            </>
          }
          subtitle="From your first sale to managing multiple locations, our platform gives you complete control over your business."
        />
        <div className="mt-16 flex flex-col gap-20 sm:mt-20 sm:gap-28">
          {FEATURES.map((feature) => (
            <FeatureRow key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
