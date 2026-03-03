import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function RingsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = sectionRef.current;
    if (!container) return;

    // --- Elements ---
    const ringVisual = container.querySelector(".ring-visual");
    const titleLines = container.querySelectorAll(".ring-line");
    const desc = container.querySelector(".ring-desc");

    // --- Initial states ---
    if (ringVisual)
      gsap.set(ringVisual, { scale: 0.6, opacity: 0, rotation: -15 });
    gsap.set(titleLines, { y: 100, opacity: 0, rotateX: 40 });
    if (desc) gsap.set(desc, { y: 30, opacity: 0 });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // 1. Ring visual scales in and rotates
          if (ringVisual) {
            gsap.to(ringVisual, {
              scale: 1,
              opacity: 0.12,
              rotation: 0,
              duration: 2,
              ease: "power3.out",
            });
          }

          // 2. Title lines cascade in
          gsap.to(titleLines, {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1.2,
            stagger: 0.15,
            delay: 0.3,
            ease: "power3.out",
          });

          // 3. Description fades in
          if (desc) {
            gsap.to(desc, {
              y: 0,
              opacity: 1,
              duration: 1,
              delay: 1,
              ease: "power2.out",
            });
          }

          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(container);

    // Ring parallax rotation on scroll (scrub)
    const ctx = gsap.context(() => {
      if (ringVisual) {
        gsap.to(ringVisual, {
          rotation: 12,
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: 2,
            invalidateOnRefresh: true,
          },
        });
      }
    }, sectionRef);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section items-center justify-center relative"
      style={{ perspective: "800px" }}
    >
      {/* Saturn rings close-up visual */}
      <div
        className="ring-visual absolute"
        style={{
          width: "120vw",
          height: "120vw",
          maxWidth: "1400px",
          maxHeight: "1400px",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          opacity: 0.12,
          willChange: "transform",
        }}
      >
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              inset: `${i * 3}%`,
              border: `${i % 3 === 0 ? 3 : 1}px solid rgba(212, 167, 71, ${0.4 - i * 0.025})`,
              transform: "rotateX(75deg)",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-8xl mx-auto">
        <h2
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2.5rem, 7vw, 7rem)",
            fontWeight: 700,
            lineHeight: 0.95,
            textTransform: "uppercase",
          }}
        >
          <span className="ring-line block">THE MOST</span>
          <span className="ring-line block">SPECTACULAR</span>
          <span className="ring-line block">RINGS IN THE</span>
          <span className="ring-line block">SOLAR SYSTEM</span>
        </h2>

        <p
          className="ring-desc body-text mt-10 mx-auto text-center w-full"
          style={{
            fontFamily: "var(--font-body)",
            opacity: 0.6,
          }}
        >
          STRETCHING OVER 282,000 KM FROM EDGE TO EDGE YET ONLY 10 METERS THICK
          IN PLACES, SATURN'S RINGS ARE COMPOSED OF BILLIONS OF PARTICLES OF
          ICE, ROCK, AND DUST — A COSMIC MASTERPIECE VISIBLE FROM A BILLION
          KILOMETERS AWAY.
        </p>
      </div>
    </section>
  );
}
