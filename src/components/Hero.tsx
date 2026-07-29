"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import AnimatedHeading from "@/components/AnimatedHeading";
import AnimatedParagraph from "@/components/AnimatedParagraph";
import { placeholder } from "@/lib/images";

const heroImage = placeholder("hero-main", 2400, 1600);

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <section ref={ref} className="relative flex h-screen min-h-[640px] items-end overflow-hidden bg-charcoal">
      <motion.div style={{ scale, opacity }} className="absolute inset-0">
        <Image
          src={heroImage.src}
          alt="A Four Seasons Architecture project set against a dramatic landscape"
          fill
          priority
          sizes="100vw"
          className="duotone object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col gap-8 px-6 pb-20 sm:px-10 sm:pb-28">
        <AnimatedHeading
          as="h1"
          delay={0.2}
          className="max-w-4xl font-display text-5xl font-light uppercase leading-[1.05] tracking-tight text-white sm:text-7xl lg:text-[80px]"
        >
          Architecture Designed for Every Season of Life
        </AnimatedHeading>
        <AnimatedParagraph delay={0.5} className="max-w-lg text-base text-white/80 sm:text-lg">
          We design residential, commercial, hospitality, and civic buildings that respond honestly to
          their site — and remain worth caring for decades after they&apos;re built.
        </AnimatedParagraph>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2 flex flex-wrap gap-4"
        >
          <Link
            href="/work"
            data-cursor-hover
            className="bg-white px-8 py-4 text-xs uppercase tracking-[0.2em] text-charcoal transition-colors duration-300 hover:bg-charcoal hover:text-white"
          >
            View Projects
          </Link>
          <Link
            href="/contact"
            data-cursor-hover
            className="border border-white/30 px-8 py-4 text-xs uppercase tracking-[0.2em] text-white backdrop-blur-md transition-colors duration-300 hover:bg-white/10"
          >
            Contact Us
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 right-6 hidden text-[10px] uppercase tracking-[0.2em] text-white/60 sm:right-10 sm:block"
      >
        Scroll
      </motion.div>
    </section>
  );
}
