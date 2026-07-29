import type { Metadata } from "next";
import Link from "next/link";
import AnimatedHeading from "@/components/AnimatedHeading";
import AnimatedParagraph from "@/components/AnimatedParagraph";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Four Seasons Architecture to discuss your next project.",
};

const hours = [
  { day: "Monday — Friday", time: "8:00 AM – 6:00 PM" },
  { day: "Saturday", time: "By appointment" },
  { day: "Sunday", time: "Closed" },
];

const socials = [
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://linkedin.com", label: "LinkedIn" },
  { href: "https://pinterest.com", label: "Pinterest" },
];

export default function ContactPage() {
  return (
    <div className="pb-28 pt-40 sm:pb-40 sm:pt-48">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <AnimatedHeading
          as="h1"
          className="max-w-3xl font-display text-4xl uppercase leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          Let&apos;s craft the architecture of your tomorrow.
        </AnimatedHeading>
        <AnimatedParagraph delay={0.15} className="mt-6 max-w-lg text-warm-grey">
          Tell us a little about your project and we&apos;ll be in touch within two business days.
        </AnimatedParagraph>

        <div className="mt-20 grid gap-16 border-t border-border pt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="mb-10 text-xs uppercase tracking-[0.2em] text-warm-grey">Inquiry Form</p>
            <ContactForm />
          </div>

          <div className="flex flex-col gap-14 lg:col-span-4 lg:col-start-9">
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-warm-grey">Studio</p>
              <p className="font-display text-xl">12 Kloof Street, Studio 4</p>
              <p className="text-warm-grey">Cape Town, 8001</p>
            </div>
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-warm-grey">Connect</p>
              <a href="mailto:hello@fourseasons.co.za" className="block font-display text-xl transition-colors hover:text-warm-grey">
                hello@fourseasons.co.za
              </a>
              <a href="tel:+27215550142" className="mt-1 block text-warm-grey transition-colors hover:text-charcoal">
                +27 21 555 0142
              </a>
            </div>
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-warm-grey">Hours</p>
              <div className="flex flex-col gap-1">
                {hours.map((entry) => (
                  <div key={entry.day} className="flex justify-between gap-6 text-warm-grey">
                    <span>{entry.day}</span>
                    <span>{entry.time}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-warm-grey">Follow</p>
              <div className="flex flex-wrap gap-3">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="border border-border px-4 py-2 text-xs uppercase tracking-[0.15em] text-warm-grey transition-all hover:border-charcoal hover:text-charcoal"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <div className="aspect-[21/9] w-full overflow-hidden border border-border grayscale">
            <iframe
              title="Studio location map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=18.4000%2C-33.9500%2C18.4300%2C-33.9200&layer=mapnik&marker=-33.9346%2C18.4123"
              className="h-full w-full"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* Journal callout */}
      <section className="mt-28 bg-charcoal py-28 text-center text-white sm:mt-40 sm:py-40">
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
          <p className="mb-8 text-xs uppercase tracking-[0.2em] text-white/50">The Journal</p>
          <AnimatedHeading as="h2" className="font-display text-3xl uppercase tracking-tight sm:text-5xl">
            Insights on timeless design.
          </AnimatedHeading>
          <Link
            href="/journal"
            data-cursor-hover
            className="mt-10 inline-flex items-center gap-3 border border-white/30 px-8 py-4 text-xs uppercase tracking-[0.2em] transition-colors duration-300 hover:bg-white hover:text-charcoal"
          >
            Read the Journal &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
