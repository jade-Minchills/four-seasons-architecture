import Link from "next/link";
import RevealImage from "@/components/RevealImage";
import AnimatedHeading from "@/components/AnimatedHeading";
import { placeholder } from "@/lib/images";

type Props = {
  heading: string;
  subheading?: string;
  ctaLabel: string;
  ctaHref: string;
  imageSeed?: string;
};

export default function CTASection({
  heading,
  subheading,
  ctaLabel,
  ctaHref,
  imageSeed = "cta-default",
}: Props) {
  const image = placeholder(imageSeed, 2400, 1500);

  return (
    <div className="relative flex min-h-[60vh] items-center justify-center overflow-hidden text-center sm:min-h-[70vh]">
      <RevealImage image={image} alt="" className="absolute inset-0 h-full w-full" parallax={false} />
      <div className="absolute inset-0 bg-off-white/90 backdrop-blur-sm" />
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 py-24 sm:px-10">
        <AnimatedHeading
          as="h2"
          className="mx-auto max-w-3xl font-display text-4xl uppercase leading-[0.98] text-charcoal sm:text-6xl lg:text-7xl"
        >
          {heading}
        </AnimatedHeading>
        {subheading && <p className="mx-auto mt-6 max-w-md text-warm-grey">{subheading}</p>}
        <Link
          href={ctaHref}
          data-cursor-hover
          className="mx-auto mt-10 inline-flex w-fit items-center gap-3 bg-charcoal px-10 py-5 text-xs uppercase tracking-[0.2em] text-off-white transition-colors duration-300 hover:bg-warm-grey"
        >
          {ctaLabel}
        </Link>
      </div>
    </div>
  );
}
