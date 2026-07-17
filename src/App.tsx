import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { FeelProud } from './components/FeelProud';
import { Benefits } from './components/Benefits';
import { ServiceDetails } from './components/ServiceDetails';
import { Gallery } from './components/Gallery';
import { CTA } from './components/CTA';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { StickyMobileCTA } from './components/StickyMobileCTA';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <FeelProud />
        <Benefits />
        <ServiceDetails />
        <Gallery />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <StickyMobileCTA />
    </div>
  );
}
