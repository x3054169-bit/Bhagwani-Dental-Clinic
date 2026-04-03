import { useEffect } from 'react';
import Lenis from 'lenis';
import { HelmetProvider } from 'react-helmet-async';
import SEO from './components/SEO';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import FloatingCTA from './components/FloatingCTA';
import TrustSection from './components/TrustSection';
import WhyChooseUs from './components/WhyChooseUs';

export default function App() {
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <HelmetProvider>
      <div className="min-h-screen selection:bg-brand-blue selection:text-white">
        <SEO />
        <Navbar />
        
        <main>
          <Hero />
          <TrustSection />
          <About />
          <WhyChooseUs />
          <Services />
          <Reviews />
          <FAQ />
          <Contact />
        </main>

        <footer className="bg-brand-dark text-white pt-16 md:pt-24 pb-8 md:pb-12">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12 md:gap-16 mb-16 md:mb-20">
              <div className="col-span-1 lg:col-span-2">
                <div className="flex flex-col mb-6 md:mb-8">
                  <span className="text-2xl md:text-3xl font-black text-white tracking-tighter leading-none">BHAGWANI</span>
                  <span className="text-[10px] md:text-xs font-bold text-white/40 tracking-[0.2em] leading-none mt-2">DENTAL CLINIC & IMPLANT CENTER</span>
                </div>
                <p className="text-white/40 leading-relaxed max-w-md text-base md:text-lg">
                  Setting new standards in modern dentistry with a focus on precision, comfort, and long-term oral wellness in the heart of Indore.
                </p>
              </div>
              
              <div>
                <div className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-white/40 mb-6 md:mb-8">Navigation</div>
                <div className="flex flex-col space-y-3 md:space-y-4">
                  {['Home', 'Doctors', 'Services', 'Reviews', 'Contact'].map((item) => (
                    <a key={item} href={`#${item.toLowerCase()}`} className="text-sm md:text-base text-white/60 hover:text-white transition-colors font-bold">
                      {item}
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-white/40 mb-6 md:mb-8">Contact</div>
                <div className="space-y-4 md:space-y-6">
                  <div>
                    <div className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-white/20 mb-1">Address</div>
                    <p className="text-sm md:text-base text-white/60 font-medium">9, Annapurna Rd, near ICICI Bank, Indore, MP 452009</p>
                  </div>
                  <div>
                    <div className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-white/20 mb-1">Phone</div>
                    <a href="tel:+919893050515" className="text-sm md:text-base text-white/60 font-medium hover:text-white transition-colors">+91 98930 50515</a>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="pt-8 md:pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 text-white/20 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-center md:text-left">
              <p>&copy; {new Date().getFullYear()} Bhagwani Dental Clinic. All rights reserved.</p>
              <div className="flex gap-6 md:gap-8">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>

        <FloatingCTA />
      </div>
    </HelmetProvider>
  );
}
