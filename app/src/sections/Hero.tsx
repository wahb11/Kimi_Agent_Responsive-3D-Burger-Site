import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const heroImages = [
  { src: '/images/signature-1.jpg', alt: 'Fresh bagel sandwich', className: 'hero-card-1' },
  { src: '/images/signature-3.jpg', alt: 'Smoothie bowl', className: 'hero-card-2' },
  { src: '/images/signature-4.jpg', alt: 'Gourmet burger', className: 'hero-card-3' },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (contentRef.current) {
        const els = contentRef.current.querySelectorAll('[data-hero]');
        gsap.fromTo(
          els,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.12,
            ease: 'power4.out',
            delay: 0.15,
          }
        );
      }

      if (cardsRef.current) {
        const cards = cardsRef.current.children;
        gsap.fromTo(
          cards,
          { y: 120, opacity: 0, scale: 0.92 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.2,
            stagger: 0.18,
            ease: 'power3.out',
            delay: 0.4,
          }
        );

      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleOrderClick = () => {
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} id="hero" className="hero-section">
      <div className="hero-bg" />
      <div className="hero-grain" />
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />

      <div className="hero-inner">
        <div ref={contentRef} className="hero-content">
          <span data-hero className="hero-eyebrow">
            Brooklyn · Est. 2019
          </span>

          <h1 data-hero className="hero-title">
            <span className="hero-title-line">Crafted</span>
            <span className="hero-title-line hero-title-accent">Fresh.</span>
            <span className="hero-title-line">Served Bold.</span>
          </h1>

          <p data-hero className="hero-subtitle">
            Authentic halal deli &amp; cold-pressed juice bar.
            Hand-rolled bagels, gourmet sandwiches, and vibrant blends — made from scratch every morning.
          </p>

          <div data-hero className="hero-actions">
            <button onClick={handleOrderClick} className="btn-primary hero-btn">
              Explore Menu
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-ghost hero-btn"
            >
              Our Story
            </a>
          </div>

          <div data-hero className="hero-tags">
            {['100% Halal', 'Daily Fresh', 'Juice Bar'].map((tag) => (
              <span key={tag} className="hero-tag">{tag}</span>
            ))}
          </div>

          <div data-hero className="hero-mobile-image lg:hidden">
            <img src="/images/signature-1.jpg" alt="Fresh bagel sandwich" />
          </div>
        </div>

        <div ref={cardsRef} className="hero-gallery">
          {heroImages.map((img) => (
            <div key={img.className} className={`hero-card ${img.className}`}>
              <img src={img.src} alt={img.alt} />
              <div className="hero-card-shine" />
            </div>
          ))}
        </div>
      </div>

      <div className="hero-scroll-hint">
        <span>Scroll</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </div>
    </section>
  );
}
