import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

export default function TemperatureChapter() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Reveal animation via IntersectionObserver
  useRevealOnScroll(sectionRef, ".reveal");

  // Thermometer fills + stat chip stagger — consolidated into single observer
  useEffect(() => {
    const container = sectionRef.current;
    if (!container) return;

    const saturnThermo = container.querySelector(".thermo-fill");
    const earthThermo = container.querySelector(".thermo-fill-earth");
    const chips = container.querySelectorAll(".stat-chip");

    if (saturnThermo)
      gsap.set(saturnThermo, { scaleY: 0, transformOrigin: "bottom" });
    if (earthThermo)
      gsap.set(earthThermo, { scaleY: 0, transformOrigin: "bottom" });
    if (chips.length) gsap.set(chips, { y: 20, opacity: 0 });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Thermometer fills
          if (saturnThermo) {
            gsap.to(saturnThermo, {
              scaleY: 1,
              duration: 1.8,
              delay: 0.3,
              ease: "power2.out",
            });
          }
          if (earthThermo) {
            gsap.to(earthThermo, {
              scaleY: 1,
              duration: 1.4,
              delay: 0.6,
              ease: "power2.out",
            });
          }
          // Stat chip stagger
          if (chips.length) {
            gsap.to(chips, {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.1,
              delay: 1,
              ease: "power2.out",
            });
          }
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="section-short">
      <div className="max-w-7xl mx-auto w-full px-6">
        {/* Header */}
        <span className="chapter-label reveal">[ CHAPTER ] TEMPERATURE</span>

        <h2
          className="reveal mt-4"
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2rem, 5vw, 4.5rem)",
            fontWeight: 700,
            lineHeight: 0.95,
            textTransform: "uppercase",
          }}
        >
          SATURN VS. EARTH
        </h2>

        <h3
          className="reveal mt-3"
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(1rem, 2.5vw, 2rem)",
            fontWeight: 600,
            lineHeight: 1.1,
            textTransform: "uppercase",
            fontStyle: "italic",
            opacity: 0.5,
          }}
        >
          A WORLD OF TEMPERATURE EXTREMES
        </h3>

        {/* Temperature comparison grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-20">
          {/* Saturn temps */}
          <div className="reveal">
            <p
              className="text-xs tracking-[0.2em] uppercase mb-6"
              style={{
                fontFamily: "var(--font-body)",
                color: "#60a5fa",
                opacity: 0.7,
              }}
            >
              SATURN
            </p>
            <div className="flex items-end gap-8">
              {/* Thermometer */}
              <div
                className="relative flex-shrink-0"
                style={{ width: "12px", height: "220px" }}
              >
                <div
                  className="absolute inset-0 rounded-full"
                  style={{ background: "rgba(255,255,255,0.06)" }}
                />
                <div
                  className="thermo-fill absolute bottom-0 left-0 right-0 rounded-full"
                  style={{
                    height: "80%",
                    background:
                      "linear-gradient(to top, #2563eb, #60a5fa, #93c5fd)",
                  }}
                />
                <div
                  className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full"
                  style={{
                    width: "20px",
                    height: "20px",
                    background: "#2563eb",
                    boxShadow: "0 0 12px rgba(37,99,235,0.4)",
                  }}
                />
              </div>

              <div>
                <div
                  className="font-bold"
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(2.5rem, 5vw, 4rem)",
                    color: "#60a5fa",
                    lineHeight: 1,
                  }}
                >
                  -178°C
                </div>
                <p
                  className="mt-3"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "clamp(0.8rem, 1.2vw, 1rem)",
                    color: "var(--color-fg)",
                    opacity: 0.45,
                    lineHeight: 1.6,
                    maxWidth: "320px",
                  }}
                >
                  Average cloud-top temperature on Saturn — colder than anything
                  on Earth.
                </p>
              </div>
            </div>
          </div>

          {/* Earth temps */}
          <div className="reveal">
            <p
              className="text-xs tracking-[0.2em] uppercase mb-6"
              style={{
                fontFamily: "var(--font-body)",
                color: "#f97316",
                opacity: 0.7,
              }}
            >
              EARTH
            </p>
            <div className="flex items-end gap-8">
              {/* Thermometer */}
              <div
                className="relative flex-shrink-0"
                style={{ width: "12px", height: "220px" }}
              >
                <div
                  className="absolute inset-0 rounded-full"
                  style={{ background: "rgba(255,255,255,0.06)" }}
                />
                <div
                  className="thermo-fill-earth absolute bottom-0 left-0 right-0 rounded-full"
                  style={{
                    height: "45%",
                    background:
                      "linear-gradient(to top, #dc2626, #f97316, #fbbf24)",
                  }}
                />
                <div
                  className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full"
                  style={{
                    width: "20px",
                    height: "20px",
                    background: "#dc2626",
                    boxShadow: "0 0 12px rgba(220,38,38,0.4)",
                  }}
                />
              </div>

              <div>
                <div
                  className="font-bold"
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(2.5rem, 5vw, 4rem)",
                    color: "#f97316",
                    lineHeight: 1,
                  }}
                >
                  +15°C
                </div>
                <p
                  className="mt-3"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "clamp(0.8rem, 1.2vw, 1rem)",
                    color: "var(--color-fg)",
                    opacity: 0.45,
                    lineHeight: 1.6,
                    maxWidth: "320px",
                  }}
                >
                  Average surface temperature on Earth — a haven of warmth by
                  comparison.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
