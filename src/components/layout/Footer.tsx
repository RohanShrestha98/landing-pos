import { Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import { BRAND_NAME } from '@/config/site';

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: 'Platform',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'POS', href: '#pos' },
      { label: 'Inventory', href: '#inventory' },
      { label: 'Store Management', href: '#stores' },
      { label: 'Staff Management', href: '#staff' },
      { label: 'Attendance', href: '#attendance' },
      { label: 'Sales Reports', href: '#reports' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Retail Stores', href: '#solutions' },
      { label: 'Grocery Stores', href: '#solutions' },
      { label: 'Convenience Stores', href: '#solutions' },
      { label: 'Multi-Store Businesses', href: '#solutions' },
    ],
  },
  {
    title: 'Vendors',
    links: [
      { label: 'Become a Vendor', href: '#vendors' },
      { label: 'Vendor Pricing', href: '#vendors' },
      { label: 'Vendor Features', href: '#vendors' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#about' },
      { label: 'Contact', href: '#contact' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms and Conditions', href: '#' },
    ],
  },
];

const SOCIALS = [
  { icon: Twitter, label: 'Twitter' },
  { icon: Instagram, label: 'Instagram' },
  { icon: Linkedin, label: 'LinkedIn' },
  { icon: Youtube, label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(4,1fr)] lg:gap-8">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              {BRAND_NAME} brings POS, inventory, staff, vendors, e-commerce, and analytics
              together so retail businesses can run and grow from one place.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/70 ring-1 ring-white/15 transition-all duration-300 hover:bg-brand-gradient hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="font-display text-sm font-bold">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/60 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-white/50 transition-colors hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-white/50 transition-colors hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
