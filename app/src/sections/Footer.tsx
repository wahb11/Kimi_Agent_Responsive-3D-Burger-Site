import { useRef } from 'react';
import { Instagram, Facebook } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useScrollAnimations';

const quickLinks = [
  { label: 'Menu', href: '#menu' },
  { label: 'Juice Bar', href: '#juice-bar' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#order' },
];

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  useRevealOnScroll(footerRef, { stagger: 0.08, y: 30, start: 'top 92%' });

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer ref={footerRef} data-reveal-group className="footer">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          <div data-reveal>
            <span className="font-accent text-xl font-bold text-white tracking-wide">
              Gourmet<span className="text-coral">Flaming</span>
            </span>
            <p className="mt-4 text-sm text-white/50 font-body max-w-xs leading-relaxed">
              Fresh halal deli &amp; juice bar serving Brooklyn since 2019.
            </p>
          </div>

          <div data-reveal>
            <h4 className="font-accent text-xs uppercase tracking-[2px] text-white/35 mb-5">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-body text-sm text-white/70 hover:text-white transition-colors w-fit"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div data-reveal>
            <h4 className="font-accent text-xs uppercase tracking-[2px] text-white/35 mb-5">Follow Us</h4>
            <div className="flex gap-3">
              <a href="#" onClick={(e) => e.preventDefault()} className="social-icon" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" onClick={(e) => e.preventDefault()} className="social-icon" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" onClick={(e) => e.preventDefault()} className="social-icon" aria-label="TikTok">
                <TikTokIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div data-reveal className="footer-divider">
          <p className="text-xs text-white/35 text-center font-body">
            &copy; 2025 Gourmet Flaming Grill &amp; Juice Bar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
