import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useRevealOnScroll, useTextReveal } from '../hooks/useScrollAnimations';

const signatureItems = [
  {
    image: '/images/signature-1.jpg',
    title: 'The O-Bagel Classic',
    desc: 'Pastrami & swiss on sesame bagel',
    span: 'bento-wide',
  },
  {
    image: '/images/signature-2.jpg',
    title: 'Green Goddess Wrap',
    desc: 'Falafel, avocado, tahini',
    span: 'bento-tall',
  },
  {
    image: '/images/signature-3.jpg',
    title: 'Sunrise Smoothie Bowl',
    desc: 'Acai, granola, fresh berries',
    span: 'bento-normal',
  },
  {
    image: '/images/signature-4.jpg',
    title: 'Brooklyn Smash Burger',
    desc: 'Double patty, special sauce',
    span: 'bento-normal',
  },
];

export default function SignatureCreations() {
  const gridRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  useRevealOnScroll(gridRef, { stagger: 0.12, y: 40 });
  useTextReveal(titleRef);

  return (
    <section id="signature" className="section-padding bg-light">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div ref={titleRef} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-12">
          <div>
            <span data-line className="section-eyebrow">Chef&apos;s Picks</span>
            <h2 data-line className="section-title mt-3">Signature Creations</h2>
          </div>
          <p data-line className="text-dark/60 font-body max-w-sm text-[15px] leading-relaxed">
            Fresh bagels, gourmet sandwiches &amp; cold-pressed juices — each one crafted with care.
          </p>
        </div>

        <div ref={gridRef} data-reveal-group className="bento-grid">
          {signatureItems.map((item) => (
            <article key={item.title} data-reveal className={`bento-card ${item.span}`}>
              <div
                className="bento-image"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <div className="bento-overlay">
                <div>
                  <h3 className="font-accent font-semibold text-white text-base md:text-lg tracking-wide">
                    {item.title}
                  </h3>
                  <p className="text-white/70 text-sm mt-1 font-body">{item.desc}</p>
                </div>
                <div className="bento-arrow">
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
