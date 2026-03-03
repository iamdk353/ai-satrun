import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

const equipment = [
  {
    key: "probe",
    label: "Probe",
    image: "/probe.png",
    description:
      "An atmospheric probe designed to plunge deep into Saturn's cloud layers, measuring temperature, pressure, wind speed, and chemical composition before being crushed by the immense pressure. The Huygens-class probe is the only lander to have reached Titan.",
    specs: ["Max Depth: 600 km", "Transmit Time: 72 min", "Weight: 349 kg"],
  },
  {
    key: "orbiter",
    label: "Orbiter",
    image: "/orbiter.png",
    description:
      "Saturn's orbiter maps the planet's magnetic field, ring structure, and 146 moons from a carefully calculated orbital path. Equipped with radar, spectrometers, and high-gain antennas, it operates for decades with minimal fuel — gliding through Saturnian gravity wells.",
    specs: ["Mission Duration: 13+ years", "Orbits: 294", "Fuel: Hydrazine"],
  },
  {
    key: "lander",
    label: "Lander",
    image: "/lander.png",
    description:
      "A Titan lander built for the moon's thick nitrogen atmosphere and hydrocarbon lakes. Protected by an aeroshell for atmospheric entry, it carries instruments for sampling the surface — searching for prebiotic chemistry on Saturn's largest moon.",
    specs: ["Landing Zone: Titan", "Surface Ops: 3 hrs", "Cameras: 3"],
  },
  {
    key: "rover",
    label: "Rover",
    image: "/rover.png",
    description:
      "Designed for Titan's surface — the only place in the outer solar system with stable liquids. The Dragonfly-class rotorcraft flies through Titan's dense atmosphere, hopping between exploration sites to analyze organic material and assess habitability.",
    specs: ["Range: 175 km", "Flights: 36+", "Power: MMRTG"],
  },
];

export default function MissionEquipment() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState(0);

  // Reveal animation via IntersectionObserver
  useRevealOnScroll(sectionRef, ".equip-reveal");

  // Bounce watermark text on tab change
  useEffect(() => {
    if (!watermarkRef.current) return;
    gsap.fromTo(
      watermarkRef.current,
      { scale: 0.85, opacity: 0 },
      {
        scale: 1,
        opacity: 0.1,
        duration: 0.6,
        ease: "back.out(2)",
      },
    );
  }, [activeTab]);

  const active = equipment[activeTab];

  return (
    <section ref={sectionRef} className="section-short relative">
      {/* Background watermark */}
      <div
        ref={watermarkRef}
        className="watermark-text absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap"
      >
        {active.label.toUpperCase()}
      </div>

      <div className="max-w-7xl mx-auto w-full px-6 lg:px-8 relative z-10 space-y-6">
        <span className="chapter-label equip-reveal">[ CHAPTER ] TOOLS</span>

        <h2
          className="equip-reveal"
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2rem, 5vw, 5rem)",
            fontWeight: 700,
            lineHeight: 0.95,
            textTransform: "uppercase",
          }}
        >
          MISSION
          <br />
          EQUIPMENT
        </h2>

        {/* Tab navigation */}
        <div className="equip-reveal flex flex-wrap gap-3 mt-10">
          {equipment.map((item, i) => (
            <button
              key={item.key}
              onClick={() => setActiveTab(i)}
              className="w-[80px] h-[40px] text-sm tracking-[0.12em] uppercase transition-all duration-300 cursor-pointer"
              style={{
                fontFamily: "var(--font-body)",
                background:
                  activeTab === i
                    ? "var(--color-accent-dark)"
                    : "rgba(255,249,238,0.04)",
                color:
                  activeTab === i ? "var(--color-accent)" : "var(--color-fg)",
                border:
                  activeTab === i
                    ? "1px solid var(--color-accent)"
                    : "1px solid var(--color-border)",
                borderRadius: "9999px",
                fontWeight: activeTab === i ? 600 : 400,
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
          {/* Equipment image — crossfade */}
          <div className="relative flex items-center justify-center min-h-[300px] lg:min-h-[450px]">
            {equipment.map((item, i) => (
              <img
                key={item.key}
                src={item.image}
                alt={item.label}
                loading="lazy"
                className="absolute max-h-[300px] lg:max-h-[450px] object-contain"
                style={{
                  opacity: activeTab === i ? 1 : 0,
                  transition: "opacity 0.5s ease-in-out",
                }}
              />
            ))}
          </div>

          {/* Description */}
          <div className="flex flex-col justify-center">
            <h3
              className="transition-all duration-300"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                fontWeight: 700,
                textTransform: "uppercase",
              }}
            >
              {active.label}
            </h3>
            <p className="body-text mt-4">{active.description}</p>

            {/* Specs */}
            <div className="flex flex-wrap gap-3 h-10 justify-center items-center ">
              {active.specs.map((spec, i) => (
                <span
                  key={i}
                  className=" text-xs tracking-wider uppercase  text-center"
                  style={{
                    fontFamily: "var(--font-body)",

                    color: "var(--color-fg)",
                    opacity: 0.7,
                  }}
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
