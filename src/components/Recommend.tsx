"use client";

import ScrollReveal from "./ScrollReveal";

const recommendations = [
  { icon: "👨‍👩‍👧‍👦", label: "가족 여행" },
  { icon: "😴", label: "이동 없이 쉬고 싶은 분" },
  { icon: "💰", label: "가성비 중시 여행자" },
];

export default function Recommend() {
  return (
    <section className="section-padding">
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
            Who It&apos;s For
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
            이런 분께 추천합니다
          </h2>
        </ScrollReveal>

        <div className="grid sm:grid-cols-3" style={{ gap: "16px" }}>
          {recommendations.map((item, i) => (
            <ScrollReveal key={i} delay={100 * (i + 1)}>
              <div
                className="text-center"
                style={{
                  background: "var(--surface)",
                  borderRadius: "12px",
                  padding: "24px",
                  transition: "all 0.3s ease",
                }}
              >
                <div
                  className="flex items-center justify-center"
                  style={{
                    width: "48px",
                    height: "48px",
                    background: "#fff",
                    borderRadius: "50%",
                    margin: "0 auto 16px",
                    fontSize: "20px",
                  }}
                >
                  {item.icon}
                </div>
                <h4
                  style={{
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "var(--text-primary)",
                  }}
                >
                  {item.label}
                </h4>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
