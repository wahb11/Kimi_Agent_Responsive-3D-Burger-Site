import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useRevealOnScroll, useTextReveal } from '../hooks/useScrollAnimations';

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useRevealOnScroll(leftRef, { x: -80, start: 'top 78%' });
  useRevealOnScroll(imageRef, { x: 60, start: 'top 78%' });
  useTextReveal(titleRef, 'top 80%');

  return (
    <section id="about" ref={sectionRef} className="section-padding bg-white">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col-reverse md:flex-row items-center gap-10 md:gap-14">
        <div ref={leftRef} className="w-full md:w-[52%]">
          <div ref={titleRef}>
            <span data-line className="section-eyebrow">Our Story</span>
            <h2 className="section-title mt-4">
              <span data-line className="block">Rooted in Brooklyn.</span>
              <span data-line className="block">Raised on Flavor.</span>
            </h2>
          </div>

          <p className="mt-6 text-[15px] text-dark/65 max-w-[480px] font-body leading-relaxed">
            Every morning at 4 AM, we start fresh. Our bagels are hand-rolled and boiled the old-school way.
            Our meats are 100% halal, sourced from trusted local purveyors. We blend tradition with creativity —
            because great food should feel like home and taste like adventure.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {['Hand-Rolled Bagels', 'Local Sourcing', 'Family Recipes'].map((tag) => (
              <span key={tag} className="about-tag">{tag}</span>
            ))}
          </div>

          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="mt-8 inline-flex items-center gap-2 text-coral font-accent text-sm font-medium group"
          >
            Explore the Menu
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div ref={imageRef} className="w-full md:w-[48%] relative">
          <div className="about-image-wrap">
            <img
              src="/images/about-interior.jpg"
              alt="Warm deli interior with fresh bagels on display"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="about-badge">
            <span className="text-[10px] uppercase tracking-widest opacity-80">Est.</span>
            <span className="font-display text-2xl font-bold">2019</span>
          </div>
        </div>
      </div>
    </section>
  );
}
