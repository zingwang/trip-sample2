"use client";

import ScrollReveal from "./ScrollReveal";

const facilities = [
  { icon: "🏊", name: "수영장", desc: "깨끗하고 넓음" },
  { icon: "🛌", name: "객실", desc: "깔끔하고 조용함" },
  { icon: "🙋", name: "직원 서비스", desc: "친절한 응대" },
];

export default function Facilities() {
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
            Facilities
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
            시설 및 서비스
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-3" style={{ gap: "20px" }}>
          {facilities.map((facility, i) => (
            <ScrollReveal key={i} delay={100 * (i + 1)}>
              <div
                className="flex items-center"
                style={{
                  gap: "16px",
                  padding: "20px",
                  background: "#fff",
                  border: "1px solid var(--border-color)",
                  borderRadius: "12px",
                  transition: "all 0.3s ease",
                }}
              >
                <div
                  className="flex items-center justify-center"
                  style={{
                    width: "44px",
                    height: "44px",
                    background: "var(--surface)",
                    borderRadius: "10px",
                    fontSize: "18px",
                    flexShrink: 0,
                  }}
                >
                  {facility.icon}
                </div>
                <div>
                  <h4
                    style={{
                      fontSize: "14px",
                      fontWeight: 500,
                      color: "var(--text-primary)",
                      marginBottom: "4px",
                    }}
                  >
                    {facility.name}
                  </h4>
                  <p style={{ fontSize: "13px", color: "var(--text-tertiary)" }}>
                    {facility.desc}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Image Grid */}
        <ScrollReveal delay={400}>
          <div
            className="grid grid-cols-2 overflow-hidden"
            style={{ gap: "4px", marginTop: "32px", borderRadius: "16px" }}
          >
            <img
              src="https://images.unsplash.com/photo-1540541338287-41700207dee6?w=600&q=80"
              alt="Resort pool"
              className="w-full h-full object-cover"
              style={{ aspectRatio: "4/3" }}
              loading="lazy"
            />
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80"
              alt="Resort room"
              className="w-full h-full object-cover"
              style={{ aspectRatio: "4/3" }}
              loading="lazy"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
