import { useRef } from 'react';
import { CircleDot, Sandwich, WrapText, Salad, CupSoda, EggFried } from 'lucide-react';
import { useRevealOnScroll, useTextReveal } from '../hooks/useScrollAnimations';

const menuCategories = [
  { icon: CircleDot, title: 'Bagels', desc: 'Hand-rolled daily. Sesame, everything, poppy, plain, whole wheat.' },
  { icon: Sandwich, title: 'Sandwiches', desc: 'Gourmet halal deli meats, fresh veggies, house-made spreads.' },
  { icon: WrapText, title: 'Wraps', desc: 'Spinach, tomato basil, or whole wheat. Stuffed with flavor.' },
  { icon: Salad, title: 'Salads', desc: 'Crisp greens, premium toppings, signature dressings.' },
  { icon: CupSoda, title: 'Smoothies', desc: 'Fruit blends, protein shakes, green detox options.' },
  { icon: EggFried, title: 'Breakfast', desc: 'Eggs any style, omelets, breakfast bagels, pancakes.' },
];

export default function MenuHighlights() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useTextReveal(titleRef);
  useRevealOnScroll(cardsRef, { stagger: 0.08, y: 50, start: 'top 82%' });

  return (
    <section id="menu" ref={sectionRef} className="section-padding bg-cream">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <div ref={titleRef} className="text-center mb-10 md:mb-12">
          <span data-line className="section-eyebrow">What We Serve</span>
          <h2 data-line className="section-title mt-3">Menu Highlights</h2>
          <p data-line className="mt-4 text-dark/55 font-body max-w-md mx-auto text-[15px]">
            Something delicious for every craving
          </p>
        </div>

        <div ref={cardsRef} data-reveal-group className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {menuCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div key={cat.title} data-reveal className="menu-card group">
                <div className="menu-card-icon">
                  <Icon className="w-5 h-5 text-coral" strokeWidth={1.5} />
                </div>
                <h3 className="font-accent text-sm font-semibold uppercase tracking-[1.5px] text-dark mt-5">
                  {cat.title}
                </h3>
                <p className="mt-2 text-sm text-dark/55 font-body leading-relaxed">
                  {cat.desc}
                </p>
                <div className="menu-card-line" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
