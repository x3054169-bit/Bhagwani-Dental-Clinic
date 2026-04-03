import { Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      {/* Mobile Sticky Bottom Bar */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/90 backdrop-blur-xl border-t border-brand-gray p-4 flex gap-3 shadow-[0_-10px_30px_rgba(0,0,0,0.1)]"
          >
            <a 
              href="tel:+919893050515" 
              className="flex-1 btn-dark flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-bold active:scale-95 transition-transform"
            >
              <Phone size={18} fill="currentColor" />
              Call Now
            </a>
            <a 
              href="https://wa.me/919893050515?text=I%20want%20to%20book%20an%20appointment" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-1 bg-brand-green text-white flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-bold active:scale-95 transition-transform shadow-lg shadow-brand-green/20"
            >
              <MessageCircle size={18} fill="currentColor" />
              WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Floating Circles */}
      <AnimatePresence>
        {isVisible && (
          <div className="fixed bottom-6 right-6 z-50 hidden md:flex flex-col gap-4">
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={scrollToTop}
              className="w-14 h-14 bg-white text-brand-dark rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95 border border-brand-gray"
              aria-label="Back to Top"
            >
              <ArrowUp size={24} />
            </motion.button>

            <motion.a
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ delay: 0.1 }}
              href="https://wa.me/919893050515?text=I%20want%20to%20book%20an%20appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 bg-brand-green text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
              aria-label="WhatsApp"
            >
              <MessageCircle size={28} fill="currentColor" />
            </motion.a>
            
            <motion.a
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ delay: 0.2 }}
              href="tel:+919893050515"
              className="w-14 h-14 bg-brand-blue text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
              aria-label="Call Now"
            >
              <Phone size={28} fill="currentColor" />
            </motion.a>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
