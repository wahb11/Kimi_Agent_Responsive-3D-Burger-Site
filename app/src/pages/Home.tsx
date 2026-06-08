import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navigation from '../components/Navigation';
import Hero from '../sections/Hero';
import Marquee from '../sections/Marquee';
import HalalBanner from '../sections/HalalBanner';
import Stats from '../sections/Stats';
import SignatureCreations from '../sections/SignatureCreations';
import About from '../sections/About';
import JuiceBar from '../sections/JuiceBar';
import MenuHighlights from '../sections/MenuHighlights';
import Testimonials from '../sections/Testimonials';
import Location from '../sections/Location';
import Footer from '../sections/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    refresh();

    return () => {
      window.removeEventListener('load', refresh);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="relative">
      <Navigation />
      <main>
        <Hero />
        <Marquee />
        <HalalBanner />
        <Stats />
        <SignatureCreations />
        <About />
        <JuiceBar />
        <MenuHighlights />
        <Testimonials />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
