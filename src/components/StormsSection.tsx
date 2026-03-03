import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

export default function StormsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  // Title + subtitle reveal via IntersectionObserver
  useRevealOnScroll(sectionRef, ".storm-reveal", {
    y: 80,
    stagger: 0.2,
    duration: 1,
  });

  // Background parallax — this one uses ScrollTrigger (scrub is fine)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const stormBg = sectionRef.current?.querySelector(".storm-bg");
      if (stormBg) {
        gsap.to(stormBg, {
          backgroundPosition: "60% 50%",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 2,
            invalidateOnRefresh: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section items-center justify-center relative"
    >
      {/* Storm background */}
      <div
        className="storm-bg absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 20% 50%, rgba(180, 100, 20, 0.4) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 40%, rgba(160, 80, 10, 0.3) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 80%, rgba(120, 60, 5, 0.2) 0%, transparent 40%),
            linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.8) 100%)
          `,
          backgroundPosition: "40% 50%",
        }}
      />

      {/* Hexagonal pattern overlay */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.04]"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
      >
        <pattern
          id="hex"
          width="10"
          height="17.32"
          patternUnits="userSpaceOnUse"
          patternTransform="scale(2)"
        >
          <polygon
            points="5,0 10,2.89 10,8.66 5,11.55 0,8.66 0,2.89"
            fill="none"
            stroke="white"
            strokeWidth="0.2"
          />
          <polygon
            points="5,5.77 10,8.66 10,14.43 5,17.32 0,14.43 0,8.66"
            fill="none"
            stroke="white"
            strokeWidth="0.2"
          />
        </pattern>
        <rect width="100%" height="100%" fill="url(#hex)" />
      </svg>

      <div className="relative z-10 text-center">
        <h2
          ref={titleRef}
          className="storm-reveal"
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(3rem, 9vw, 9rem)",
            fontWeight: 800,
            lineHeight: 0.9,
            textTransform: "uppercase",
          }}
        >
          HEXAGONAL
          <br />
          STORMS
        </h2>

        <h3
          className="storm-reveal mt-4"
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(1.2rem, 3vw, 2.5rem)",
            fontWeight: 600,
            textTransform: "uppercase",
          }}
        >
          BIGGER THAN EARTH ITSELF
        </h3>
      </div>
    </section>
  );
}
