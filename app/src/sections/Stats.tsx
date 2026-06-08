import { useRef } from 'react';
import { useRevealOnScroll, useCounter } from '../hooks/useScrollAnimations';

const stats = [
  { value: 6, suffix: '+', label: 'Years Serving Brooklyn' },
  { value: 50, suffix: '+', label: 'Menu Items' },
  { value: 100, suffix: '%', label: 'Halal Certified' },
  { value: 4, suffix: 'AM', label: 'Fresh Prep Starts' },
];

function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const countRef = useRef<HTMLSpanElement>(null);
  useCounter(countRef, value, suffix);

  return (
    <div data-reveal className="stat-card">
      <span ref={countRef} className="stat-number">
        0{suffix}
      </span>
      <p className="stat-label">{label}</p>
    </div>
  );
}

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  useRevealOnScroll(sectionRef, { stagger: 0.15, y: 40 });

  return (
    <section ref={sectionRef} data-reveal-group className="stats-section">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
