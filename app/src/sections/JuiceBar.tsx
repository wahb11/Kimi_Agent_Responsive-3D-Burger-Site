import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useRevealOnScroll, useParallax } from '../hooks/useScrollAnimations';

const juices = ['Green Detox', 'Tropical Mango', 'Berry Blast', 'Citrus Sunrise'];

export default function JuiceBar() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useRevealOnScroll(contentRef, { stagger: 0.12, y: 50, start: 'top 75%' });
  useParallax(bgRef, 8);

  return (
    <section id="juice-bar" ref={sectionRef} className="juice-section">
      <div ref={bgRef} className="juice-bg">
        <img src="/images/juice-bar.jpg" alt="" aria-hidden="true" />
      </div>

      <div className="juice-inner">
        <div ref={contentRef} data-reveal-group className="max-w-[600px]">
          <span data-reveal className="section-eyebrow text-white/70">Cold-Pressed &amp; Fresh</span>
          <h2 data-reveal className="juice-title font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 leading-[1.1]">
            The Juice Bar
          </h2>
          <p data-reveal className="mt-5 text-white/85 font-body text-[15px] leading-relaxed">
            From detox greens to tropical mango blends, every juice is cold-pressed fresh to order.
            No added sugar, no shortcuts — just pure, vibrant flavor in every sip.
          </p>

          <div data-reveal className="flex flex-wrap gap-2 mt-6">
            {juices.map((j) => (
              <span key={j} className="juice-pill">{j}</span>
            ))}
          </div>

          <a
            data-reveal
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-outline mt-8"
          >
            View Full Menu
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
