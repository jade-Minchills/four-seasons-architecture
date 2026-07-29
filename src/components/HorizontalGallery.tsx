"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import type { ProjectImage } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalGallery({ images }: { images: ProjectImage[] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const distance = () => track.scrollWidth - section.clientWidth;
      if (distance() <= 0) return;

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={sectionRef} className="relative overflow-x-auto no-scrollbar md:overflow-hidden">
      <div ref={trackRef} className="flex w-max gap-6 px-6 sm:px-10 md:gap-10 md:px-16">
        {images.map((item, i) => (
          <div
            key={i}
            className="relative h-[60vh] w-[80vw] shrink-0 overflow-hidden sm:w-[55vw] md:h-[70vh] md:w-[42vw]"
          >
            <Image src={item.image.src} alt={item.caption} fill sizes="60vw" className="duotone object-cover" />
            <p className="absolute bottom-4 left-4 text-xs uppercase tracking-[0.15em] text-off-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
              {item.caption}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
