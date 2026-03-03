import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

const images = [
  { src: "/g1.png", label: "Saturn Rising" },
  { src: "/g2.png", label: "Titan's Haze" },
  { src: "/g3.png", label: "Ring Shadow" },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Card reveal via IntersectionObserver
  useRevealOnScroll(sectionRef, ".gallery-card", {
    y: 80,
    stagger: 0.15,
    duration: 1,
  });

  // Parallax on inner content — ScrollTrigger scrub is fine for this
  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll(".gallery-card");
      cards?.forEach((card) => {
        const inner = card.querySelector(".gallery-inner");
        if (inner) {
          gsap.to(inner, {
            y: -30,
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.5,
              invalidateOnRefresh: true,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-short">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto px-4">
        {images.map((img, i) => (
          <div
            key={i}
            className="gallery-card relative overflow-hidden rounded-lg"
            style={{
              aspectRatio: "9 / 16",
            }}
          >
            <img
              src={img.src}
              alt={img.label}
              loading="lazy"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
