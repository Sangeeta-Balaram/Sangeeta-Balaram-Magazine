"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const items = [
  { src: "/cd.png", alt: "cd", left: "left-0 md:-left-8", top: "top-[15%]", width: 300, height: 300 },
];

export default function ScrollIcons() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const handleScroll = () => {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const progress = Math.max(0, Math.min(1, (windowHeight - rect.top) / (windowHeight + rect.height)));
      setScrollProgress(progress);
    };

    handleScroll();

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.addEventListener("scroll", handleScroll, { passive: true });
        } else {
          window.removeEventListener("scroll", handleScroll);
        }
      },
      { threshold: 0 }
    );

    obs.observe(el);
    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div ref={sectionRef} className="absolute inset-0 pointer-events-none z-10">
      {items.map((item) => {
        const p = scrollProgress;
        const translateY = 300 - p * 600;
        const rotate = p * 360;
        const opacity = p < 0.1 ? p * 10 : p > 0.8 ? (1 - p) * 5 : 1;

        return (
          <div
            key={item.alt}
            className={`absolute ${item.left} ${item.top}`}
            style={{
              transform: `translateY(${translateY}px) rotate(${rotate}deg)`,
              opacity: Math.max(0, opacity),
            }}
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              className="object-contain drop-shadow-lg"
              priority
            />
          </div>
        );
      })}
    </div>
  );
}
