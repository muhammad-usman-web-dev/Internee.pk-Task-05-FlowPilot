import { useState } from 'react';
import Navbar from './components/Navbar';
import DemoModal from './components/DemoModal';
import Hero from './sections/Hero';
import TrustSection from './sections/TrustSection';
import ValueProp from './sections/ValueProp';
import Features from './sections/Features';
import ProductShowcase from './sections/ProductShowcase';
import HowItWorks from './sections/HowItWorks';
import Testimonials from './sections/Testimonials';
import Pricing from './sections/Pricing';
import FAQ from './sections/FAQ';
import FinalCTA from './sections/FinalCTA';
import Footer from './sections/Footer';

export default function App() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-brand-600 focus:text-white focus:px-4 focus:py-2 focus:rounded"
      >
        Skip to content
      </a>

      <Navbar />

      <main>
        <Hero onBookDemo={() => setDemoOpen(true)} />
        <TrustSection />
        <ValueProp />
        <Features />
        <ProductShowcase />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <FAQ />
        <FinalCTA onBookDemo={() => setDemoOpen(true)} />
      </main>

      <Footer />

      <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </>
  );
}
