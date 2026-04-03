import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="pt-4 md:pt-6 pb-8 md:pb-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="hero-gradient relative min-h-[70vh] md:min-h-[80vh] flex flex-col items-center justify-center pt-24 md:pt-32 pb-12 md:pb-20 px-4 md:px-12">
          {/* Practice Hours Floating */}
          <div className="absolute top-32 right-8 md:right-12 text-right hidden lg:block">
            <div className="text-xs font-bold uppercase tracking-widest opacity-70 mb-2">Practice Hours</div>
            <div className="text-sm font-medium">Monday—Saturday: 10:00—21:00</div>
            <div className="text-sm font-medium">Sunday: Closed</div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl"
          >
            <div className="inline-flex items-center gap-2 md:gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3.5 py-1.5 md:px-5 md:py-2.5 mb-6 md:mb-10">
              <div className="flex -space-x-2 md:-space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-brand-blue bg-gray-200 overflow-hidden shadow-lg">
                    <img 
                      src={`https://i.pravatar.cc/100?img=${i+20}`} 
                      alt={`Patient ${i}`} 
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
              <span className="text-xs md:text-sm font-bold text-white/90 tracking-tight">Trusted by 113+ patients</span>
            </div>
            <h1 className="text-5xl md:text-[140px] font-black leading-[0.9] md:leading-[0.85] mb-8 md:mb-12 tracking-tighter uppercase">
              Your smile <br /> <span className="text-white/40">comes first</span>
            </h1>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-6 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 md:gap-4"
          >
            <div className="w-px h-12 md:h-20 bg-gradient-to-b from-white/40 to-transparent"></div>
            <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 rotate-90 origin-left translate-x-1">Scroll</span>
          </motion.div>

          <div className="w-full max-w-6xl mt-8 md:mt-12 bg-brand-white rounded-[32px] md:rounded-[40px] overflow-hidden shadow-2xl relative">
            <img 
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1074&auto=format&fit=crop" 
              alt="Patient with a beautiful smile" 
              className="w-full h-[300px] md:h-[600px] object-cover"
              loading="eager"
              referrerPolicy="no-referrer"
            />
            
            {/* Floating Info Cards */}
            <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-8 grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
              {[
                { label: "Discount 5%", sub: "For therapeutic treatment" },
                { label: "Free consultation", sub: "For all dental services" },
                { label: "Installments 0%", sub: "Flexible payment plans" }
              ].map((card, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + (i * 0.1) }}
                  className="bg-white/80 backdrop-blur-md p-4 md:p-6 rounded-2xl md:rounded-3xl border border-white/40 flex flex-col justify-between group cursor-pointer hover:bg-white transition-colors"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-brand-dark font-bold text-sm md:text-base mb-0.5 md:mb-1">{card.label}</div>
                      <div className="text-[10px] md:text-xs text-brand-dark/60 leading-tight">{card.sub}</div>
                    </div>
                    <ArrowUpRight size={16} className="text-brand-dark/40 group-hover:text-brand-dark transition-colors md:hidden" />
                  </div>
                  <div className="hidden md:flex justify-end mt-4">
                    <ArrowUpRight size={20} className="text-brand-dark/40 group-hover:text-brand-dark transition-colors" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
