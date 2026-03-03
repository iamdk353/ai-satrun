import { useRef } from "react";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

const stats = [
  {
    value: "120,536",
    unit: "KM",
    label: "DIAMETER",
    sub: "9× wider than Earth",
  },
  {
    value: "-178",
    unit: "°C",
    label: "AVG TEMP",
    sub: "Cloud-top temperature",
  },
  { value: "10.44", unit: "M/S²", label: "GRAVITY", sub: "Similar to Earth's" },
  {
    value: "146",
    unit: "MOONS",
    label: "SATELLITES",
    sub: "Including Titan & Enceladus",
  },
  { value: "96%", unit: "H₂", label: "ATMOSPHERE", sub: "Hydrogen & Helium" },
  {
    value: "10,759",
    unit: "DAYS",
    label: "ORBITAL PERIOD",
    sub: "29.5 Earth years",
  },
  {
    value: "1.4B",
    unit: "KM",
    label: "AVG DISTANCE",
    sub: "From Earth to Saturn",
  },
  {
    value: "10.7",
    unit: "HOURS",
    label: "DAY LENGTH",
    sub: "One Saturn rotation",
  },
];

export default function StatsGrid() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Reveal animation via IntersectionObserver
  useRevealOnScroll(sectionRef, ".stat-card", { stagger: 0.06 });

  return (
    <section ref={sectionRef} className="section-short">
      <div className="max-w-7xl mx-auto w-full px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="relative overflow-hidden min-h-[320px] flex justify-center items-center">
            <img
              src="/statimg.jpg"
              className="h-full w-full object-cover"
              alt=""
              loading="lazy"
            />
          </div>

          {/* Right — stats grid */}
          <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--color-border)]">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="stat-card bg-[var(--color-bg)] p-6 flex flex-col justify-between items-center text-center"
                style={{ minHeight: "160px" }}
              >
                <div>
                  <span
                    className="text-2xl md:text-3xl font-bold text-center"
                    style={{
                      fontFamily: "var(--font-heading)",
                      color: "var(--color-fg)",
                    }}
                  >
                    {stat.value}
                  </span>
                  <span
                    className="text-sm ml-1"
                    style={{
                      fontFamily: "var(--font-body)",
                      color: "var(--color-accent)",
                    }}
                  >
                    {stat.unit}
                  </span>
                </div>
                <div className="mt-auto">
                  <p
                    className="text-xs tracking-[0.15em] uppercase"
                    style={{
                      fontFamily: "var(--font-body)",
                      color: "var(--color-fg)",
                      opacity: 0.5,
                    }}
                  >
                    {stat.label}
                  </p>
                  <p
                    className="text-xs mt-1"
                    style={{
                      fontFamily: "var(--font-body)",
                      color: "var(--color-fg)",
                      opacity: 0.3,
                    }}
                  >
                    {stat.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
