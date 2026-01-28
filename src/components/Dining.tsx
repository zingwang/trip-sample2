"use client";

import ScrollReveal from "./ScrollReveal";

export default function Dining() {
  return (
    <section className="section-padding" style={{ background: "var(--surface)" }}>
      <div className="container-custom">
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
            Dining
          </p>
          <h2
            className="font-light"
            style={{
              fontSize: "clamp(1.5rem, 4vw, 2rem)",
              color: "var(--text-primary)",
              lineHeight: 1.4,
              marginBottom: "40px",
            }}
          >
            식사
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2" style={{ gap: "24px" }}>
          <ScrollReveal delay={100} direction="left">
            <div className="card">
              <p
                className="uppercase tracking-widest"
                style={{
                  fontSize: "10px",
                  color: "var(--accent)",
                  letterSpacing: "0.15em",
                  marginBottom: "16px",
                }}
              >
                Dinner
              </p>
              <p style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.7 }}>
                저녁은 무난한 편입니다. 특별히 기대하지 않으면 만족스럽게 즐길 수 있습니다.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200} direction="right">
            <div className="card">
              <p
                className="uppercase tracking-widest"
                style={{
                  fontSize: "10px",
                  color: "var(--primary)",
                  letterSpacing: "0.15em",
                  marginBottom: "16px",
                }}
              >
                Breakfast
              </p>
              <p style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.7 }}>
                조식은 선택지가 다양해 만족도가 높습니다. 매일 다른 메뉴를 즐길 수 있어요.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
