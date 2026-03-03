import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import timelineImages from "./timeline_images.json";

export default function DistanceChapter() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  // Image preloading
  useEffect(() => {
    let loadedCount = 0;
    const totalImages = timelineImages.length;

    timelineImages.forEach((imgSrc, index) => {
      const img = new Image();
      img.decoding = "async";
      img.src = `/satrun/${imgSrc}`;

      img.onload = () => {
        imagesRef.current[index] = img;
        loadedCount++;
        if (loadedCount > totalImages * 0.1 && !imagesLoaded) {
          setImagesLoaded(true);
        }
      };
    });
  }, []);

  // Canvas sizing
  useEffect(() => {
    const handleResize = () => {
      if (!canvasRef.current || !sectionRef.current) return;
      const dpr = window.devicePixelRatio || 1;
      const canvasContainer = canvasRef.current.parentElement;
      if (!canvasContainer) return;
      const rect = canvasContainer.getBoundingClientRect();
      canvasRef.current.width = rect.width * dpr;
      canvasRef.current.height = rect.height * dpr;
      const ctx2d = canvasRef.current.getContext("2d");
      if (ctx2d) ctx2d.scale(dpr, dpr);
      ScrollTrigger.refresh();
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [imagesLoaded]);

  // ScrollTrigger + image sequence
  useEffect(() => {
    if (!sectionRef.current || !canvasRef.current || !imagesLoaded) return;

    const canvas = canvasRef.current;
    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;

    const renderFrame = (index: number) => {
      const img = imagesRef.current[index];
      if (!img) return;

      ctx2d.clearRect(0, 0, canvas.width, canvas.height);

      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img.width / img.height;

      let drawWidth = canvas.width;
      let drawHeight = canvas.height;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imgRatio) {
        drawHeight = canvas.width / imgRatio;
        offsetY = (canvas.height - drawHeight) / 2;
      } else {
        drawWidth = canvas.height * imgRatio;
        offsetX = (canvas.width - drawWidth) / 2;
      }

      ctx2d.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    renderFrame(0);

    const ctx = gsap.context(() => {
      // Text reveals — simple entrance, NOT scrubbed
      sectionRef.current?.querySelectorAll(".reveal").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            delay: i * 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              invalidateOnRefresh: true,
            },
          },
        );
      });

      // Image sequence — pinned, scrubbed
      const animationState = { frame: 0 };

      gsap.to(animationState, {
        frame: timelineImages.length - 1,
        snap: "frame",
        ease: "none",
        onUpdate: () => renderFrame(Math.round(animationState.frame)),
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=200%",
          scrub: 0.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Force a delayed refresh so all downstream sections recalculate after pin space is added
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [imagesLoaded]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden min-h-screen lg:h-screen lg:flex lg:items-center py-24 lg:py-0"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 max-w-7xl mx-auto w-full h-full lg:items-center px-6 lg:px-8">
        {/* LEFT TEXT */}
        <div className="flex flex-col justify-center">
          <span className="chapter-label reveal block mb-4 text-[#D4A747] text-sm tracking-widest uppercase">
            [ CHAPTER ] BEAUTY
          </span>
          <h2
            className="reveal text-5xl font-bold"
            style={{ fontFamily: "var(--font-heading)", lineHeight: 1 }}
          >
            THE
            <br />
            JEWEL OF
            <br />
            THE SYSTEM
          </h2>
          <p className="body-text reveal mt-8 max-w-md text-gray-400">
            Saturn is not just a planet; it is a stunning ringed masterpiece.
            Its iconic rings, composed mostly of ice particles, rocky debris,
            and dust, span up to 282,000 kilometers from the planet, yet are
            astonishingly thin—often no more than 10 meters thick.
          </p>
        </div>

        {/* RIGHT — IMAGE SEQUENCE */}
        <div className="relative h-[50vh] lg:h-[80vh] w-full rounded-3xl overflow-hidden bg-[#020205] border border-white/5 shadow-2xl flex items-center justify-center">
          <canvas
            ref={canvasRef}
            className="w-full h-full absolute top-0 left-0 transition-opacity duration-1000"
            style={{ opacity: imagesLoaded ? 1 : 0 }}
          />

          {!imagesLoaded && (
            <div className="absolute inset-0 flex items-center justify-center text-[var(--color-accent)] font-mono text-xs tracking-widest animate-pulse">
              [ ESTABLISHING CONNECTION... ]
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
