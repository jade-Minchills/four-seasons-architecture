import Link from "next/link";

const studioLinks = [
  { href: "/work", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#process", label: "Process" },
];

const moreLinks = [
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

const socials = [
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://linkedin.com", label: "LinkedIn" },
  { href: "https://pinterest.com", label: "Pinterest" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-off-white">
      <div className="mx-auto max-w-[1600px] px-6 pb-10 pt-24 sm:px-10 sm:pt-32">
        <div className="grid gap-16 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl uppercase leading-[1.05] tracking-tighter sm:text-4xl">
              Four Seasons
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-warm-grey">Permanence &amp; Precision</p>
            <p className="mt-6 max-w-xs text-sm text-warm-grey">
              Considered, enduring buildings for every season of life.
            </p>
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-charcoal">Studio</p>
            {studioLinks.map((link) => (
              <Link key={link.label} href={link.href} className="w-fit text-warm-grey transition-colors hover:text-charcoal">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-charcoal">More</p>
            {moreLinks.map((link) => (
              <Link key={link.label} href={link.href} className="w-fit text-warm-grey transition-colors hover:text-charcoal">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-charcoal">Connect</p>
            <a href="mailto:hello@fourseasons.co.za" className="w-fit text-warm-grey transition-colors hover:text-charcoal">
              hello@fourseasons.co.za
            </a>
            <a href="tel:+27215550142" className="w-fit text-warm-grey transition-colors hover:text-charcoal">
              +27 21 555 0142
            </a>
            <div className="mt-2 flex flex-wrap gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-border px-3 py-1.5 text-xs uppercase tracking-[0.15em] text-warm-grey transition-all hover:border-charcoal hover:text-charcoal"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-2 border-t border-border pt-8 text-[10px] uppercase tracking-[0.15em] text-warm-grey sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Four Seasons Architecture. Permanence &amp; Precision.</p>
          <p>Cape Town &middot; South Africa</p>
        </div>
      </div>
    </footer>
  );
}
