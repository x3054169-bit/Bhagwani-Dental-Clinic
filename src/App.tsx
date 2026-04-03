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
import { CheckCircle2, ShieldCheck, Zap, Heart, Award, Users } from 'lucide-react';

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
      <div className="min-h-screen">
        <SEO />
        <Navbar />
        
        <main>
          <Hero />
          
          {/* Trust Section */}
          <section className="py-16 bg-brand-blue text-white rounded-[40px] mx-4 md:mx-8 mb-12">
            <div className="container mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                <div>
                  <div className="text-5xl font-bold mb-2">5.0</div>
                  <div className="text-xs opacity-60 uppercase tracking-widest font-bold">Google Rating</div>
                </div>
                <div>
                  <div className="text-5xl font-bold mb-2">113+</div>
                  <div className="text-xs opacity-60 uppercase tracking-widest font-bold">Happy Patients</div>
                </div>
                <div>
                  <div className="text-5xl font-bold mb-2">10+</div>
                  <div className="text-xs opacity-60 uppercase tracking-widest font-bold">Years Exp.</div>
                </div>
                <div>
                  <div className="text-5xl font-bold mb-2">100%</div>
                  <div className="text-xs opacity-60 uppercase tracking-widest font-bold">Painless Care</div>
                </div>
              </div>
            </div>
          </section>

          <About />
          
          {/* Why Choose Us */}
          <section className="section-padding bg-brand-white">
            <div className="container mx-auto">
              <div className="mb-16">
                <div className="text-xs font-bold uppercase tracking-widest text-brand-dark/40 mb-4">Why Choose Us</div>
                <h3 className="text-5xl md:text-7xl font-bold text-brand-dark">Setting new standards</h3>
              </div>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { icon: <Award className="text-brand-blue" />, title: "Experienced Doctor", desc: "Dr. Himanshu Bhagwani brings years of clinical expertise and precision." },
                  { icon: <Zap className="text-brand-blue" />, title: "Painless Procedures", desc: "We use advanced techniques to ensure your comfort throughout the treatment." },
                  { icon: <Heart className="text-brand-blue" />, title: "Affordable Pricing", desc: "Quality dental care that fits your budget with transparent billing." },
                  { icon: <ShieldCheck className="text-brand-blue" />, title: "Modern Equipment", desc: "Equipped with the latest dental technology for accurate diagnosis." },
                  { icon: <Users className="text-brand-blue" />, title: "Friendly Staff", desc: "Our cooperative team ensures a smooth and pleasant clinic visit." },
                  { icon: <CheckCircle2 className="text-brand-blue" />, title: "Sterilized Environment", desc: "We follow strict hygiene protocols for your safety and well-being." },
                ].map((item, i) => (
                  <div key={i} className="p-10 rounded-[40px] bg-brand-gray border border-brand-gray flex flex-col gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-brand-dark mb-3">{item.title}</h4>
                      <p className="text-brand-dark/60 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <Services />
          <Reviews />
          <FAQ />
          <Contact />
        </main>

        <footer className="bg-brand-dark text-white pt-24 pb-12">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-16 mb-20">
              <div className="col-span-1 lg:col-span-2">
                <div className="flex flex-col mb-8">
                  <span className="text-3xl font-black text-white tracking-tighter leading-none">BHAGWANI</span>
                  <span className="text-xs font-bold text-white/40 tracking-[0.2em] leading-none mt-2">DENTAL CLINIC & IMPLANT CENTER</span>
                </div>
                <p className="text-white/40 leading-relaxed max-w-md text-lg">
                  Setting new standards in modern dentistry with a focus on precision, comfort, and long-term oral wellness in the heart of Indore.
                </p>
              </div>
              
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 mb-8">Navigation</div>
                <div className="flex flex-col space-y-4">
                  {['Home', 'Doctors', 'Services', 'Reviews', 'Contact'].map((item) => (
                    <a key={item} href={`#${item.toLowerCase()}`} className="text-white/60 hover:text-white transition-colors font-bold">
                      {item}
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 mb-8">Contact</div>
                <div className="space-y-6">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-white/20 mb-1">Address</div>
                    <p className="text-white/60 font-medium">9, Annapurna Rd, near ICICI Bank, Indore, MP 452009</p>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-white/20 mb-1">Phone</div>
                    <a href="tel:+919893050515" className="text-white/60 font-medium hover:text-white transition-colors">+91 98930 50515</a>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-white/20 text-[10px] font-bold uppercase tracking-[0.2em]">
              <p>&copy; {new Date().getFullYear()} Bhagwani Dental Clinic. All rights reserved.</p>
              <div className="flex gap-8">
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
