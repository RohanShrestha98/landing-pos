export const BRAND_NAME = 'Storely';

export const BRAND_TAGLINE = 'One platform for stores, sales, and growth.';

export type NavLink = {
  label: string;
  href: string;
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'For Vendors', href: '#vendors' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export type Plan = {
  name: string;
  blurb: string;
  monthly: number;
  stores: string;
  users: string;
  badge?: string;
  featured?: boolean;
  cta: string;
  features: string[];
  footnote?: string;
};

export const STORE_PLANS: Plan[] = [
  {
    name: 'Starter',
    blurb: 'Everything a first store needs to open, sell, and stay organized.',
    monthly: 9.99,
    stores: 'Up to 1 store included',
    users: '10 user accounts included',
    cta: 'Start Your Free Journey',
    features: [
      'POS access with fast checkout',
      'Inventory & product management',
      'Category and brand management',
      'Basic sales reports',
      'Staff management',
      'Vendor management',
      'Basic attendance management',
      'Order management',
      'Standard support',
    ],
    footnote: 'Additional stores $4.99/mo each · paid user add-ons available',
  },
  {
    name: 'Growth',
    blurb: 'For growing teams that need deeper analytics and purchasing tools.',
    monthly: 29.99,
    stores: 'Up to 5 stores included',
    users: 'Up to 50 users included',
    badge: 'Most Popular',
    featured: true,
    cta: 'Choose Growth',
    features: [
      'Everything in Starter',
      'Advanced sales analytics',
      'Advanced inventory management',
      'Purchase management',
      'Vendor purchasing',
      'Attendance reports',
      'More detailed staff permissions',
      'Store performance comparisons',
      'Priority support',
    ],
    footnote: 'Additional stores and users available as paid add-ons',
  },
  {
    name: 'Enterprise',
    blurb: 'For multi-location businesses that run on data and control.',
    monthly: 59.99,
    stores: 'Up to 12 stores included',
    users: 'Up to 100 users included',
    cta: 'Talk to Us',
    features: [
      'Everything in Growth',
      'Advanced business analytics',
      'Multi-location management',
      'Advanced reporting',
      'Centralized inventory visibility',
      'Advanced employee management',
      'Custom business configuration',
      'Premium support',
    ],
    footnote: 'Additional stores and users available as paid add-ons',
  },
];

export const VENDOR_PLANS: Plan[] = [
  {
    name: 'Vendor Starter',
    blurb: 'Get your catalog in front of retailers on the platform.',
    monthly: 19.99,
    stores: '1 vendor account',
    users: 'Up to 50 product listings',
    cta: 'Become a Vendor',
    features: [
      'Basic vendor profile',
      'Product catalog',
      'Order management',
      'Basic sales tracking',
      'Standard support',
    ],
    footnote: 'Suggested starting price — configurable per vendor',
  },
  {
    name: 'Vendor Growth',
    blurb: 'Stand out in the marketplace and manage more orders.',
    monthly: 49.99,
    stores: '1 vendor account',
    users: 'Up to 250 product listings',
    badge: 'Recommended',
    featured: true,
    cta: 'Become a Vendor',
    features: [
      'Enhanced vendor profile',
      'Featured product opportunities',
      'Purchase order management',
      'Advanced sales reports',
      'Customer & store relationship management',
      'Priority support',
    ],
    footnote: 'Suggested starting price — configurable per vendor',
  },
  {
    name: 'Vendor Pro',
    blurb: 'For established wholesalers selling at serious volume.',
    monthly: 99.99,
    stores: '1 vendor account',
    users: 'Up to 1,000 product listings',
    cta: 'Become a Vendor',
    features: [
      'Premium vendor profile',
      'Featured vendor opportunities',
      'Advanced product management',
      'Advanced order analytics',
      'Business performance reports',
      'Priority support',
    ],
    footnote: 'Suggested starting price — configurable per vendor',
  },
];

export const PRICING_NOTE =
  'Prices shown are suggested starting prices, not final rates. Plans, store limits, and add-on pricing are configurable and can be tailored to your business.';

export const ADDITIONAL_STORE_PRICE = 4.99;

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
  image: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Sample Testimonial',
    role: 'Convenience Store Owner · Placeholder Review',
    quote:
      'This is sample feedback shown while we collect real customer stories. Replace this text with genuine feedback from a store owner using the platform.',
    rating: 5,
    image:
      'https://images.pexels.com/photos/33680700/pexels-photo-33680700.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
  },
  {
    name: 'Sample Testimonial',
    role: 'Multi-Location Retailer · Placeholder Review',
    quote:
      'Sample review placeholder. Real testimonials from verified businesses will appear here once customers share their experience running multi-store operations.',
    rating: 5,
    image:
      'https://images.pexels.com/photos/33799456/pexels-photo-33799456.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
  },
  {
    name: 'Sample Testimonial',
    role: 'Wholesale Vendor · Placeholder Review',
    quote:
      'Sample review placeholder. Vendor-side feedback about connecting with retailers and managing purchase orders will be featured here.',
    rating: 4,
    image:
      'https://images.pexels.com/photos/7752818/pexels-photo-7752818.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
  },
];

export type Faq = {
  question: string;
  answer: string;
};

export const FAQS: Faq[] = [
  {
    question: 'What is this platform?',
    answer:
      'An all-in-one store management platform that combines POS, inventory, multi-store management, staff and attendance, vendor purchasing, orders, e-commerce, and sales analytics in a single subscription.',
  },
  {
    question: 'Can I manage multiple stores?',
    answer:
      'Yes. You can create and manage multiple store locations from one account, each with its own products, staff, sales, opening hours, and performance tracking.',
  },
  {
    question: 'How much does the Starter plan cost?',
    answer:
      'The Starter plan is $29.99 per month and is designed for businesses getting started with the platform.',
  },
  {
    question: 'How many stores are included?',
    answer:
      'Starter includes up to 5 stores, Growth includes up to 10, and Enterprise includes up to 25.',
  },
  {
    question: 'How much does an additional store cost?',
    answer:
      'Each additional store beyond your plan’s included limit costs $4.99 per month. Growth and Enterprise also offer paid add-ons for extra stores and users.',
  },
  {
    question: 'How many employees can I add?',
    answer:
      'Starter includes 3 user accounts, Growth includes 10, and Enterprise includes 25. Additional users are available as configurable paid add-ons on every plan.',
  },
  {
    question: 'Can I manage employee attendance?',
    answer:
      'Yes. Employees clock in and out, and you can review daily attendance, working hours, late arrivals, shift schedules, and attendance reports.',
  },
  {
    question: 'Can I sell products through POS?',
    answer:
      'Yes. The POS supports fast checkout, barcode scanning, product search, variants, cart management, discounts, tax calculations, and split payments across cash and card.',
  },
  {
    question: 'Can I manage vendors?',
    answer:
      'Yes. You can add vendors, manage their profiles and contact details, and browse their product catalogs to keep your supply side organized.',
  },
  {
    question: 'Can I buy products from vendors?',
    answer:
      'Yes. Store owners can browse vendors, compare products and prices, place purchase orders, track order status, and manage incoming inventory and reordering.',
  },
  {
    question: 'Can I create an online store?',
    answer:
      'Yes. Every store can have an online storefront connected to the management system, with a product catalog, images, descriptions, availability, branding, and store information.',
  },
  {
    question: 'Can I upgrade my subscription?',
    answer:
      'Yes. You can move between plans as your business grows, for example from Starter to Growth when you need more stores, users, or analytics.',
  },
  {
    question: 'Can I cancel my subscription?',
    answer:
      'Yes. Subscriptions can be cancelled at any time. Your plan simply does not renew at the end of the current billing period.',
  },
  {
    question: 'How can I become a vendor?',
    answer:
      'Choose one of the vendor packages below and subscribe. Vendors get a profile, product catalog, and order management tools to sell to stores on the platform.',
  },
  {
    question: 'Are vendor subscriptions different from store subscriptions?',
    answer:
      'Yes. Vendor subscriptions are separate packages with their own pricing and listing limits, independent of store-owner plans.',
  },
];
