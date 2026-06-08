import { useRef } from 'react';
import { Moon, ArrowRight } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useScrollAnimations';

export default function HalalBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  useRevealOnScroll(sectionRef, { y: 30, duration: 0.7 });

  return (
    <section ref={sectionRef} className="halal-banner">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center md:justify-between gap-5 text-center md:text-left">
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
          <div className="halal-icon">
            <Moon className="w-7 h-7 text-white" strokeWidth={1.5} />
          </div>
          <div>
            <p className="font-accent text-sm md:text-base uppercase tracking-[2px] text-white font-medium">
              100% Halal Certified
            </p>
            <p className="text-white/60 text-sm mt-1 font-body">
              Prepared fresh daily with trusted ingredients
            </p>
          </div>
        </div>

        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex items-center gap-2 text-coral font-accent text-sm hover:gap-3 transition-all group"
        >
          Learn More
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </section>
  );
}
