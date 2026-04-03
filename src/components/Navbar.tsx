import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Doctors', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-3 md:py-4 bg-brand-dark/80 backdrop-blur-xl border-b border-white/5' : 'py-4 md:py-8 bg-transparent'}`}>
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <a href="#home" className="flex flex-col group">
            <span className="text-lg md:text-xl font-black text-white tracking-tighter leading-none group-hover:text-brand-blue transition-colors">BHAGWANI</span>
            <span className="text-[8px] md:text-[10px] font-bold text-white/60 tracking-[0.2em] leading-none mt-1">DENTAL CLINIC</span>
          </a>
          
          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-10 ml-12">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 hover:text-white transition-all duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-brand-blue transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a href="tel:+919893050515" className="hidden md:flex btn-primary items-center gap-2" aria-label="Book Appointment by calling">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Book Appointment
          </a>
          
          {/* Mobile Toggle */}
          <button 
            className="lg:hidden p-2.5 md:p-3 bg-white/20 backdrop-blur-md border border-white/20 rounded-xl md:rounded-2xl text-white transition-colors hover:bg-white/30" 
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close Menu" : "Open Menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} className="md:w-6 md:h-6" /> : <Menu size={20} className="md:w-6 md:h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden absolute top-16 md:top-20 left-4 right-4 bg-brand-dark rounded-[24px] md:rounded-[32px] p-6 md:p-8 shadow-2xl overflow-hidden border border-white/10"
          >
            <div className="flex flex-col space-y-4 md:space-y-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg md:text-xl font-bold text-white"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="tel:+919893050515" 
                className="btn-primary text-center py-2.5 md:py-3 flex items-center justify-center gap-2"
                onClick={() => setIsOpen(false)}
              >
                <Phone size={18} />
                Call Now
              </a>
              <a 
                href="https://wa.me/919893050515?text=I%20want%20to%20book%20an%20appointment" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-brand-green text-white text-center py-2.5 md:py-3 rounded-xl font-bold flex items-center justify-center gap-2"
                onClick={() => setIsOpen(false)}
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
