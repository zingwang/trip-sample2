"use client";

export default function Footer() {
  return (
    <footer style={{ padding: "40px 0", borderTop: "1px solid var(--border-color)" }}>
      <div className="container-custom">
        <div
          className="flex flex-col sm:flex-row items-center justify-between"
          style={{ gap: "16px" }}
        >
          <p style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>
            Resort Review &mdash; A Personal Travel Log
          </p>
          <p style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>
            &copy; 2025. All memories reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
