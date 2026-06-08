import { useRef } from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';
import { useRevealOnScroll, useTextReveal } from '../hooks/useScrollAnimations';

export default function Location() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useTextReveal(titleRef);
  useRevealOnScroll(leftRef, { x: -60, start: 'top 78%' });
  useRevealOnScroll(rightRef, { x: 60, start: 'top 78%' });

  return (
    <section id="order" ref={sectionRef} className="section-padding bg-white">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col md:flex-row gap-10 md:gap-16">
        <div ref={leftRef} className="w-full md:w-1/2">
          <div ref={titleRef}>
            <span data-line className="section-eyebrow">Visit Us</span>
            <h2 className="section-title mt-4">
              <span data-line className="block">Find Your</span>
              <span data-line className="block">Flavor Spot</span>
            </h2>
          </div>

          <div className="mt-10 space-y-6">
            <div className="location-item">
              <MapPin className="w-5 h-5 text-coral flex-shrink-0" />
              <div>
                <p className="font-medium text-dark font-body text-lg">193 Neptune Ave</p>
                <p className="text-dark/55 font-body text-sm">Brooklyn, NY 11235</p>
              </div>
            </div>

            <div className="location-item">
              <Phone className="w-5 h-5 text-coral flex-shrink-0" />
              <a href="tel:+13473125504" className="text-coral font-body hover:underline">
                (347) 312-5504
              </a>
            </div>

            <div className="location-item">
              <Clock className="w-5 h-5 text-coral flex-shrink-0" />
              <div className="text-sm text-dark/55 font-body space-y-1">
                <p>Mon–Fri: 6:00 AM – 10:00 PM</p>
                <p>Sat–Sun: 7:00 AM – 11:00 PM</p>
              </div>
            </div>
          </div>

          <a
            href="https://maps.google.com/?q=193+Neptune+Ave+Brooklyn+NY+11235"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-10 w-full sm:w-auto justify-center"
          >
            Get Directions
          </a>
        </div>

        <div ref={rightRef} className="w-full md:w-1/2">
          <div className="location-map">
            <img
              src="/images/map-neptune.jpg"
              alt="Map showing 193 Neptune Avenue, Brooklyn NY"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
