import { useRef } from 'react';
import { Star } from 'lucide-react';
import { useRevealOnScroll, useTextReveal } from '../hooks/useScrollAnimations';

const reviews = [
  {
    quote: 'Best bagels in Brooklyn, hands down. The pastrami sandwich is unreal and you can taste the freshness.',
    name: 'Marcus T.',
    role: 'Regular since 2020',
    rating: 5,
  },
  {
    quote: 'The juice bar is a hidden gem. Their green detox is my morning ritual — clean, vibrant, no nonsense.',
    name: 'Sarah K.',
    role: 'Neighborhood local',
    rating: 5,
  },
  {
    quote: 'Finally a spot that does halal right without compromising on flavor. The smash burger changed my life.',
    name: 'Ahmed R.',
    role: 'Food blogger',
    rating: 5,
  },
];

export default function Testimonials() {
  const gridRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  useRevealOnScroll(gridRef, { stagger: 0.15, y: 40 });
  useTextReveal(titleRef);

  return (
    <section className="testimonials-section">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div ref={titleRef} className="text-center mb-10 md:mb-12">
          <span data-line className="section-eyebrow">What People Say</span>
          <h2 data-line className="section-title mt-3">
            Loved by Brooklyn
          </h2>
        </div>

        <div ref={gridRef} data-reveal-group className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {reviews.map((review) => (
            <article key={review.name} data-reveal className="testimonial-card">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-dark/80 font-body leading-relaxed text-[15px]">
                &ldquo;{review.quote}&rdquo;
              </p>
              <div className="mt-6 pt-6 border-t border-dark/5">
                <p className="font-accent font-semibold text-dark text-sm">{review.name}</p>
                <p className="text-dark/50 text-xs mt-1 font-body">{review.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
