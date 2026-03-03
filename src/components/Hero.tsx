import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const planetEntranceRef = useRef<HTMLDivElement>(null);
  const planetParallaxRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animations using fromTo to ensure proper initial state
      gsap.fromTo(
        titleRef.current,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.3 },
      );

      gsap.fromTo(
        subtextRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.7 },
      );

      gsap.fromTo(
        planetEntranceRef.current,
        { y: 200, scale: 0.8, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 1.5,
          ease: "power3.out",
          delay: 0.2,
        },
      );

      // Scroll parallax: inner planet wrapper moves up and scales as user scrolls
      // This is separated from the entrance animation to entirely prevent conflicting transform glitches
      gsap.to(planetParallaxRef.current, {
        y: -300,
        scale: 1.4,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      // Scroll indicator fades
      gsap.to(scrollRef.current, {
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "5% top",
          end: "15% top",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section relative overflow-hidden"
      style={{ minHeight: "120vh" }}
    >
      {/* Navbar */}
      <nav
        className="fixed top-0 left-0 w-full z-50 flex items-center justify-between"
        style={{ padding: "1.5rem var(--container-padding)" }}
      >
        <span
          className="text-sm tracking-[0.2em] uppercase"
          style={{ fontFamily: "var(--font-body)" }}
        >
          NOVA
        </span>
        <span
          className="text-sm tracking-[0.2em] uppercase opacity-60"
          style={{ fontFamily: "var(--font-body)" }}
        >
          #SaturnExploration
        </span>
      </nav>

      {/* Giant SATURN title */}
      <h1
        ref={titleRef}
        className="display-text text-center relative z-10 mt-16 opacity-0"
        style={{ fontSize: "clamp(4rem, 13vw, 15rem)" }}
      >
        SATURN
      </h1>

      {/* Subtext */}
      <div className=" w-full mx-auto flex items-center justify-center">
        <p
          ref={subtextRef}
          className="body-text w-[90vw] md:w-[70vw] lg:w-[50vw] text-center mt-8 mx-auto z-10 opacity-0"
        >
          A MISSION TO SATURN DEMANDS PATIENCE, PRECISION, AND SMART SYSTEMS.
          THE FUTURE OF THE WEB IS NO DIFFERENT: MOTION THAT GUIDES, SYSTEMS
          THAT RESPOND, INTERACTIONS THAT ADAPT.
        </p>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        className="flex flex-col items-center gap-2 mt-10 relative z-10"
      >
        <span
          className="text-xs tracking-[0.3em] uppercase opacity-40"
          style={{ fontFamily: "var(--font-body)" }}
        >
          SCROLL DOWN
        </span>
        <div className="w-px h-8 bg-current opacity-20 animate-pulse" />
      </div>

      {/* Saturn Planet — realistic image wrapper separated for distinct animations */}
      <div
        ref={planetEntranceRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-[60] flex items-end justify-start opacity-0"
      >
        <div
          ref={planetParallaxRef}
          className="relative"
          style={{
            bottom: "0%",
            left: "-10%",
            width: "65vw",
            maxWidth: "900px",
            transformOrigin: "center center",
            willChange: "transform",
          }}
        >
          <img
            src="/saturn.png"
            alt="Saturn"
            className="w-full h-auto rotate-45 scale-[-1]"
            style={{
              filter: "brightness(0.9) contrast(1.1)",
            }}
          />
        </div>
      </div>

      {/* Year badge */}
      <div
        className="absolute bottom-8 right-8 text-xs tracking-[0.2em] opacity-40 z-10"
        style={{ fontFamily: "var(--font-body)" }}
      >
        2026
      </div>
    </section>
  );
}
