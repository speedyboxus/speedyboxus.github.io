import Link from "next/link";
import type { ReactNode } from "react";

type FooterLink = {
  label: string;
  href: string;
};

const customerService: FooterLink[] = [
  { label: "Help Center", href: "/help" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Shipping Rates", href: "/shipping-rates" },
  { label: "Track Your Parcel", href: "/tracking" },
  { label: "FAQs", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
];

const aboutUs: FooterLink[] = [
  { label: "About SpeedyBox", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Careers", href: "/careers" },
];

const paymentMethods = ["Visa", "Mastercard", "GCash", "Maya", "PayMongo"];
const shippingPartners = ["LBC"];

const columnClass = "w-1/2 pr-5 lg:w-1/3";

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="mb-5 font-h4 text-caption font-bold uppercase text-gray-900">
      {children}
    </h3>
  );
}

function FooterLinks({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <FooterHeading>{title}</FooterHeading>

      <ul className="space-y-3">
        {links.map(({ label, href }) => (
          <li key={label}>
            <Link
              href={href}
              className="font-body text-caption text-gray-600 transition-colors hover:text-red-500"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PartnerList({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <div
          key={item}
          className="flex h-10 w-[calc((100%_-_1rem)/3)] items-center justify-center rounded border border-gray-200 bg-white px-1 text-center font-body text-xs font-semibold text-gray-700 shadow-sm"
        >
          {item}
        </div>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="border-t-4 border-red-500 bg-[#f5f5f5]">
      <div className="w-section-nav !h-auto !block px-5 py-14">
        {/* Main Footer */}
        <div className="flex flex-wrap gap-y-12">
          <div className={columnClass}>
            <FooterLinks title="Customer Service" links={customerService} />
          </div>

          <div className={columnClass}>
            <FooterLinks title="About SpeedyBox" links={aboutUs} />
          </div>

          <div className={columnClass}>
            <FooterHeading>Payment</FooterHeading>
            <PartnerList items={paymentMethods} />

            <div className="mt-8">
              <FooterHeading>Logistics</FooterHeading>
              <PartnerList items={shippingPartners} />
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 flex flex-col gap-5 border-t border-gray-300 pt-8 font-body text-caption text-gray-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} SpeedyBox. All Rights Reserved.</p>

          <p>Service Regions: United States | Philippines</p>
        </div>
      </div>
    </footer>
  );
}
