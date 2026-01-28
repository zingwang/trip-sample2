"use client";

import { useEffect, useRef } from "react";
import ScrollReveal from "./ScrollReveal";

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const vh = window.innerHeight;
        if (scrollY < vh) {
          const ratio = scrollY / vh;
          if (bgRef.current) {
            bgRef.current.style.transform = `translateY(${scrollY * 0.3}px) scale(1.1)`;
          }
          if (contentRef.current) {
            contentRef.current.style.opacity = `${1 - ratio * 0.8}`;
            contentRef.current.style.transform = `translateY(${-scrollY * 0.15}px)`;
          }
        }
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      className="relative flex items-center justify-center overflow-hidden"
      style={{ minHeight: "70vh" }}
    >
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)",
          transform: "scale(1.1)",
          willChange: "transform",
        }}
      />
      {/* Image Overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.25,
        }}
      />
      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.3) 100%)",
        }}
      />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 text-center"
        style={{ padding: "40px 24px", willChange: "opacity, transform" }}
      >
        <ScrollReveal>
          <p
            className="uppercase tracking-widest"
            style={{
              fontSize: "11px",
              color: "rgba(255,255,255,0.7)",
              letterSpacing: "0.25em",
              marginBottom: "20px",
            }}
          >
            Resort Review
          </p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h1
            className="font-light"
            style={{
              fontSize: "clamp(2rem, 6vw, 3.5rem)",
              color: "#fff",
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
            }}
          >
            편안한 휴식,
            <br />
            <span className="italic font-normal" style={{ color: "rgba(255,255,255,0.9)" }}>
              가성비의 정석
            </span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p
            className="font-light"
            style={{
              fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
              color: "rgba(255,255,255,0.8)",
              marginTop: "20px",
            }}
          >
            가성비 좋고 편안한 휴식에 최적화된 리조트
          </p>
        </ScrollReveal>
      </div>

      {/* Scroll Indicator */}
      <div
        className="absolute left-1/2"
        style={{ bottom: "30px", transform: "translateX(-50%)", opacity: 0.5 }}
      >
        <div
          className="flex items-start justify-center"
          style={{
            width: "20px",
            height: "32px",
            border: "1.5px solid rgba(255,255,255,0.4)",
            borderRadius: "10px",
            padding: "6px",
          }}
        >
          <div
            style={{
              width: "4px",
              height: "8px",
              background: "rgba(255,255,255,0.7)",
              borderRadius: "2px",
              animation: "scrollDot 1.5s ease-in-out infinite",
            }}
          />
        </div>
      </div>
    </section>
  );
}
