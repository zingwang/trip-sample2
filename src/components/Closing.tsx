"use client";

import ScrollReveal from "./ScrollReveal";

export default function Closing() {
  return (
    <section className="section-padding" style={{ background: "var(--surface)" }}>
      <div className="container-custom text-center">
        <ScrollReveal>
          <p
            className="uppercase tracking-widest"
            style={{
              fontSize: "11px",
              color: "var(--text-tertiary)",
              letterSpacing: "0.2em",
              marginBottom: "16px",
            }}
          >
            Summary
          </p>
          <h2
            className="font-light"
            style={{
              fontSize: "clamp(1.5rem, 4vw, 2rem)",
              color: "var(--text-primary)",
              lineHeight: 1.4,
              marginBottom: "20px",
            }}
          >
            마무리
          </h2>
          <p
            style={{
              fontSize: "15px",
              color: "var(--text-secondary)",
              maxWidth: "500px",
              margin: "0 auto 40px",
              lineHeight: 1.8,
            }}
          >
            가성비와 편의성이 균형 잡힌 리조트입니다.
            <br />
            짧은 휴식이나 가벼운 여행에 잘 어울립니다.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div
            style={{
              background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)",
              borderRadius: "20px",
              padding: "40px",
              color: "#fff",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "-50%",
                right: "-50%",
                width: "100%",
                height: "100%",
                background: "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
              }}
            />
            <p
              style={{
                fontSize: "clamp(1.1rem, 3vw, 1.4rem)",
                fontWeight: 300,
                position: "relative",
                zIndex: 1,
              }}
            >
              가성비 좋고 편안한 휴식에 최적화된 리조트
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
