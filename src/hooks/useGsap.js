import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animate elements into view on scroll.
 * @param {string} selector - CSS selector for targets inside `containerRef`
 * @param {object} options  - GSAP fromTo overrides
 */
export const useScrollReveal = (selector, options = {}) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(selector).forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: options.y ?? 50 },
          {
            opacity: 1,
            y: 0,
            duration: options.duration ?? 0.8,
            ease: options.ease ?? 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
            ...options.gsap,
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return containerRef;
};

/**
 * Subtle parallax on a single element.
 * @param {number} speed - Positive = slower than scroll (0.3 recommended)
 */
export const useParallax = (speed = 0.3) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const tl = gsap.to(el, {
      yPercent: speed * 30,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
    return () => tl.kill();
  }, [speed]);

  return ref;
};

export { gsap, ScrollTrigger };
