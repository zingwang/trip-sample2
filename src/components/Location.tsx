"use client";

import ScrollReveal from "./ScrollReveal";

const accessItems = [
  "공항에서 차로 약 20분 거리",
  "택시나 셔틀버스 이용 편리",
];

const nearbyItems = [
  "근처에 편의점 있음",
  "도보 거리 내 식당 다수",
];

export default function Location() {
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
            Location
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
            위치 및 접근성
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2" style={{ gap: "24px" }}>
          <ScrollReveal delay={100} direction="left">
            <div className="card">
              <p
                className="uppercase tracking-widest"
                style={{
                  fontSize: "10px",
                  color: "var(--primary)",
                  letterSpacing: "0.15em",
                  marginBottom: "20px",
                }}
              >
                Access
              </p>
              <ul style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {accessItems.map((item, i) => (
                  <li key={i} className="flex items-start" style={{ gap: "10px" }}>
                    <span style={{ color: "var(--primary)", flexShrink: 0, marginTop: "2px", fontWeight: 600 }}>
                      +
                    </span>
                    <span style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200} direction="right">
            <div className="card">
              <p
                className="uppercase tracking-widest"
                style={{
                  fontSize: "10px",
                  color: "var(--accent-2)",
                  letterSpacing: "0.15em",
                  marginBottom: "20px",
                }}
              >
                Nearby
              </p>
              <ul style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {nearbyItems.map((item, i) => (
                  <li key={i} className="flex items-start" style={{ gap: "10px" }}>
                    <span style={{ color: "var(--accent-2)", flexShrink: 0, marginTop: "2px", fontWeight: 600 }}>
                      &#10003;
                    </span>
                    <span style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
