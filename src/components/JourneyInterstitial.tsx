import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function JourneyInterstitial() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Text reveal on scroll
      gsap.from(textRef.current, {
        y: 100,
        opacity: 0,
        scale: 0.9,
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          end: "top 20%",
          scrub: 1,
        },
      });

      // Floating rocks idle continuous animation
      const rocks = section.querySelectorAll(".floating-rock");
      const rockTweens: gsap.core.Tween[] = [];

      rocks.forEach((rock, i) => {
        const tween = gsap.to(rock, {
          y: "+=15",
          rotation: "+=10",
          duration: 3 + i * 0.7,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          paused: true, // Start paused — visibility observer will control
        });
        rockTweens.push(tween);
      });

      // Pause infinite animations when off-screen to save CPU
      const visObserver = new IntersectionObserver(
        ([entry]) => {
          rockTweens.forEach((t) =>
            entry.isIntersecting ? t.play() : t.pause(),
          );
        },
        { threshold: 0 },
      );
      visObserver.observe(section);

      // Floating rocks parallax (applied to wrappers to prevent conflicts)
      const wrappers = section.querySelectorAll(".rock-parallax-wrapper");
      wrappers.forEach((wrapper, i) => {
        gsap.to(wrapper, {
          y: -250 - i * 150,
          rotation: 20 + i * 15,
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        });
      });

      // Cleanup observer on context revert
      return () => visObserver.disconnect();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section relative items-center justify-center overflow-hidden"
      style={{ minHeight: "120vh" }}
    >
      {/* Floating rock 1 */}
      <div
        className="rock-parallax-wrapper absolute z-20 pointer-events-none"
        style={{
          top: "50%",
          left: "15%",
          width: "120px",
          height: "100px",
          willChange: "transform",
        }}
      >
        <img
          src="/ast1.png"
          alt="Floating Asteroid"
          className="floating-rock w-full h-full object-contain"
          loading="lazy"
          style={{
            filter: "drop-shadow(0 0 20px rgba(0,0,0,0.5))",
          }}
        />
      </div>

      {/* Floating rock 2 */}
      <div
        className="rock-parallax-wrapper absolute z-20 pointer-events-none"
        style={{
          bottom: "10%",
          right: "10%",
          width: "80px",
          height: "70px",
          willChange: "transform",
        }}
      >
        <img
          src="/ast2.png"
          alt="Floating Asteroid"
          className="floating-rock w-full h-full object-contain"
          loading="lazy"
          style={{
            filter: "drop-shadow(0 0 15px rgba(0,0,0,0.5))",
          }}
        />
      </div>

      {/* Floating rock 3 */}
      <div
        className="rock-parallax-wrapper absolute z-20 pointer-events-none"
        style={{
          top: "90%",
          left: "5%",
          width: "50px",
          height: "45px",
          willChange: "transform",
        }}
      >
        <img
          src="/ast3.png"
          alt="Floating Asteroid"
          className="floating-rock w-full h-full object-contain"
          loading="lazy"
          style={{
            filter: "drop-shadow(0 0 10px rgba(0,0,0,0.5))",
          }}
        />
      </div>

      {/* Main text */}
      <h2
        ref={textRef}
        className="relative z-10 text-center"
        style={{
          fontFamily: "var(--font-heading)",
          fontSize: "clamp(2.5rem, 7vw, 7rem)",
          fontWeight: 700,
          lineHeight: 0.95,
          textTransform: "uppercase",
        }}
      >
        A JOURNEY
        <br />
        BEYOND TIME
        <br />
        AND SPACE
      </h2>
    </section>
  );
}
