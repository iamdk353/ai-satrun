import { useRef } from "react";

export default function AstronautSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{
        minHeight: "500px",
      }}
    >
      <img
        src="/astronaunt.webp"
        alt=""
        className="w-full h-full object-cover"
        loading="lazy"
      />
      {/* Top-to-bottom opacity gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 70%, rgba(0,0,0,1) 100%)",
        }}
      />
    </section>
  );
}
