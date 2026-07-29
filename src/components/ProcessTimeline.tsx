"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { processStages } from "@/data/process";

gsap.registerPlugin(ScrollTrigger);

export default function ProcessTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const distance = () => track.scrollWidth - section.clientWidth;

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
    <div
      ref={sectionRef}
      className="relative overflow-x-auto no-scrollbar py-16 lg:overflow-hidden lg:py-0"
    >
      <div ref={trackRef} className="flex w-max gap-16 px-6 pt-4 sm:px-10 lg:gap-24 lg:px-24">
        {processStages.map((stage, i) => (
          <div key={stage.index} className="relative w-[80vw] shrink-0 pt-10 sm:w-[50vw] lg:w-[26vw]">
            <div className="absolute left-0 top-0 h-px w-full bg-border" />
            <div
              className={`absolute -top-[3px] left-0 h-2 w-2 rounded-full ${
                i === 0 ? "bg-charcoal" : "bg-stone-dark"
              }`}
            />
            <p className="font-display text-xs uppercase tracking-[0.15em] text-warm-grey">{stage.index}</p>
            <h3 className="mt-4 font-display text-2xl uppercase tracking-tight lg:text-3xl">{stage.title}</h3>
            <p className="mt-4 max-w-sm text-sm text-warm-grey lg:text-base">{stage.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
