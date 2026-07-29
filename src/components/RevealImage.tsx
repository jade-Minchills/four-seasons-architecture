"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { PlaceholderImage } from "@/lib/images";

type Props = {
  image: PlaceholderImage;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  parallax?: boolean;
};

export default function RevealImage({
  image,
  alt,
  className = "",
  sizes = "100vw",
  priority = false,
  parallax = true,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], parallax ? [1.12, 1] : [1, 1]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="h-full w-full"
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        whileInView={{ clipPath: "inset(0 0 0% 0)" }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div style={{ scale }} className="h-full w-full">
          <Image
            src={image.src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className="duotone object-cover"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
