import Link from "next/link";

const FOOTER_COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Security", href: "/#security" },
      { label: "How it works", href: "/#how-it-works" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About us", href: "/#about" },
      { label: "Careers", href: "/coming-soon" },
      { label: "Journal", href: "/coming-soon" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Help center", href: "/coming-soon" },
      { label: "FAQs", href: "/coming-soon" },
      { label: "Contact us", href: "mailto:hello@payzon.example" },
    ],
  },
];

export default function FooterColumns() {
  return (
    <div className="footer-main">
      <div className="footer-brand-col">
        <Link href="/#hero" className="brand brand-footer" aria-label="Payzon home">
          <span className="brand-mark" aria-hidden="true">P</span><span>Payzon</span>
        </Link>
        <p>Your money, in good hands.<br />A secure digital wallet for everyday life.</p>
        <div className="socials">
          <a href="/coming-soon" aria-label="Instagram">ig</a>
          <a href="/coming-soon" aria-label="LinkedIn">in</a>
          <a href="/coming-soon" aria-label="X">𝕏</a>
        </div>
      </div>
      {FOOTER_COLUMNS.map((column) => (
        <div key={column.heading} className="footer-column">
          <h3>{column.heading}</h3>
          <ul>
            {column.links.map((link) => (
              <li key={link.label}><Link href={link.href}>{link.label}</Link></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
