import Link from "next/link";

const FOOTER_COLUMNS = [
  {
    heading: "PayZen",
    links: [
      { label: "Home", href: "/#hero" },
      { label: "Payments", href: "/#payments" },
      { label: "Security", href: "/#security" },
      { label: "Get started", href: "/coming-soon" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/#about" },
      { label: "Careers", href: "/coming-soon" },
      { label: "Contact", href: "/coming-soon" },
      { label: "Updates", href: "/coming-soon" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Help center", href: "/coming-soon" },
      { label: "FAQs", href: "/#faq" },
      { label: "Privacy", href: "/coming-soon" },
      { label: "Terms", href: "/coming-soon" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "LinkedIn", href: "/coming-soon" },
      { label: "Instagram", href: "/coming-soon" },
      { label: "Support", href: "/coming-soon" },
      { label: "Contact us", href: "/coming-soon" },
    ],
  },
];

export default function FooterColumns() {
  return (
    <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:gap-12">
      {FOOTER_COLUMNS.map((column) => (
        <div key={column.heading} className="space-y-3.5">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f7b99b]">
            {column.heading}
          </h3>
          <ul className="space-y-2">
            {column.links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-xs text-[#fdf2ea]/75 transition-colors hover:text-[#f7b99b]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
