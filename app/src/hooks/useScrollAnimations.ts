import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type RevealOptions = {
  y?: number;
  x?: number;
  opacity?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  start?: string;
  scrub?: boolean | number;
  scale?: number;
  rotate?: number;
};

export function useRevealOnScroll(
  ref: RefObject<HTMLElement | null>,
  options: RevealOptions = {}
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const {
      y = 60,
      x = 0,
      opacity = 0,
      duration = 0.9,
      delay = 0,
      stagger = 0.12,
      start = 'top 82%',
      scrub = false,
      scale = 1,
      rotate = 0,
    } = options;

    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const fromX = isMobile ? 0 : x;
    const fromY = isMobile && x !== 0 ? Math.max(y, 32) : y;
    const fromScale = isMobile ? 1 : scale === 1 ? undefined : scale * 0.9;

    const ctx = gsap.context(() => {
      const targets = el.dataset.revealGroup
        ? el.querySelectorAll('[data-reveal]')
        : el;

      gsap.fromTo(
        targets,
        { y: fromY, x: fromX, opacity, scale: fromScale, rotate: isMobile ? 0 : rotate },
        {
          y: 0,
          x: 0,
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: scrub ? undefined : duration,
          delay,
          stagger,
          ease: scrub ? 'none' : 'power3.out',
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: scrub ? undefined : 'play none none none',
            scrub: scrub || false,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [ref, options.y, options.x, options.opacity, options.duration, options.delay, options.stagger, options.start, options.scrub, options.scale, options.rotate]);
}

export function useParallax(
  ref: RefObject<HTMLElement | null>,
  speed = 40
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(max-width: 767px)').matches) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        yPercent: speed,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement || el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [ref, speed]);
}

export function useTextReveal(
  ref: RefObject<HTMLElement | null>,
  start = 'top 85%'
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const lines = el.querySelectorAll('[data-line]');
      gsap.fromTo(
        lines,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: 'play none none none',
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [ref, start]);
}

export function useCounter(
  ref: RefObject<HTMLElement | null>,
  end: number,
  suffix = ''
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: end,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
        onUpdate: () => {
          el.textContent = Math.round(obj.val) + suffix;
        },
      });
    }, el);

    return () => ctx.revert();
  }, [ref, end, suffix]);
}
