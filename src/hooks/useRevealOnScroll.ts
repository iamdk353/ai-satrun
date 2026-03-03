import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * A reusable hook that animates elements when they enter the viewport.
 * Uses IntersectionObserver instead of GSAP ScrollTrigger for reliability —
 * ScrollTrigger position calculations break when upstream sections use pin:true.
 */
export function useRevealOnScroll(
  containerRef: React.RefObject<HTMLElement | null>,
  selector: string = ".reveal",
  options?: {
    y?: number;
    duration?: number;
    stagger?: number;
    threshold?: number;
    once?: boolean;
  },
) {
  const hasRevealed = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const {
      y = 50,
      duration = 0.8,
      stagger = 0.12,
      threshold = 0.15,
      once = true,
    } = options || {};

    const elements = container.querySelectorAll(selector);
    if (!elements.length) return;

    // Set initial hidden state
    gsap.set(elements, { y, opacity: 0 });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && (!once || !hasRevealed.current)) {
          hasRevealed.current = true;

          gsap.to(elements, {
            y: 0,
            opacity: 1,
            duration,
            stagger,
            ease: "power2.out",
          });

          if (once) {
            observer.disconnect();
          }
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -5% 0px",
      },
    );

    observer.observe(container);

    return () => observer.disconnect();
  }, [containerRef, selector, options]);
}
