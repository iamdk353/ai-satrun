import { useRef } from "react";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

export default function Footer() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Use IntersectionObserver-based reveal (lighter than ScrollTrigger)
  useRevealOnScroll(sectionRef, ".footer-reveal", {
    y: 40,
    stagger: 0.15,
    duration: 0.8,
  });

  return (
    <footer
      ref={sectionRef}
      className="section items-center justify-center relative"
    >
      {/* Top gradient */}
      <div
        className="absolute top-0 left-0 w-full h-32"
        style={{
          background:
            "linear-gradient(180deg, var(--color-bg) 0%, transparent 100%)",
        }}
      />

      {/* Central content */}
      <div className="relative z-10 text-center w-full mx-auto   flex flex-col items-center justify-center gap-10">
        <h2
          className="footer-reveal"
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2rem, 5vw, 4.5rem)",
            fontWeight: 700,
            lineHeight: 1,
            textTransform: "uppercase",
          }}
        >
          AS A DAY ON
          <br />
          SATURN ENDS
        </h2>

        <p className="body-text footer-reveal mt-8 w-full  mx-auto">
          THE RINGS CATCH THE LAST LIGHT OF A SUN THAT IS BARELY MORE THAN A
          BRIGHT STAR IN THE SKY. ANOTHER 10.7-HOUR ROTATION BEGINS. THE
          HEXAGONAL STORM KEEPS TURNING. THE MOONS KEEP ORBITING. AND SOMEWHERE,
          A SPACECRAFT HURTLES THROUGH THE VOID, CARRYING HUMANITY'S CURIOSITY.
        </p>

        <button className="btn-primary footer-reveal mt-10">
          BEGIN YOUR JOURNEY
          <span className="ml-2">→</span>
        </button>

        <div
          className="footer-reveal mt-16 flex items-center justify-center gap-6 text-xs tracking-[0.15em] uppercase opacity-30"
          style={{ fontFamily: "var(--font-body)" }}
        >
          <span>NOVA</span>
          <span>·</span>
          <span>SATURN EXPLORATION</span>
          <span>·</span>
          <span>2026</span>
        </div>

        <p
          className="footer-reveal mt-6 text-xs opacity-20"
          style={{ fontFamily: "var(--font-body)" }}
        >
          This is a showcase built to demonstrate the power of scroll-driven
          animations, interactive motion, and cinematic web design.
        </p>
      </div>
    </footer>
  );
}
