import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="section-padding bg-brand-white">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 md:gap-20 items-center">
          <div className="lg:w-1/2 relative w-full">
            <div className="rounded-[32px] md:rounded-[40px] overflow-hidden aspect-[4/5] relative z-10 bg-brand-gray">
              <img 
                src="https://images.unsplash.com/photo-1667133295308-9ef24f71952e?q=80&w=757&auto=format&fit=crop" 
                alt="Dr. Himanshu Bhagwani - Implantologist & Cosmetic Dentist" 
                className="w-full h-full object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-4 md:-bottom-10 md:-right-10 bg-brand-blue text-white p-6 md:p-10 rounded-[24px] md:rounded-[40px] z-20 shadow-2xl">
              <div className="text-3xl md:text-5xl font-bold mb-0.5 md:mb-1">10+</div>
              <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest opacity-60">Years of <br className="hidden md:block" /> Experience</div>
            </div>
          </div>

          <div className="lg:w-1/2 mt-8 md:mt-0">
            <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-brand-dark/40 mb-3 md:mb-4">Meet Your Doctor</div>
            <h2 className="text-4xl md:text-7xl font-bold text-brand-dark mb-6 md:mb-8 leading-tight">
              Dr. Himanshu <br className="hidden md:block" /> Bhagwani
            </h2>
            <div className="text-lg md:text-xl font-bold text-brand-blue mb-6 md:mb-8">BDS, MDS | Implantologist & Cosmetic Dentist</div>
            
            <p className="text-base md:text-lg text-brand-dark/70 leading-relaxed mb-8 md:mb-12">
              Dr. Himanshu Bhagwani is a highly skilled dental surgeon dedicated to providing precision-driven, painless dental care. With a focus on advanced implantology and cosmetic dentistry, he has helped hundreds of patients regain their confidence and oral health.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-12">
              <div className="flex gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-brand-gray flex items-center justify-center text-brand-blue flex-shrink-0">
                  <Award size={20} className="md:w-6 md:h-6" />
                </div>
                <div>
                  <div className="font-bold text-brand-dark text-sm md:text-base">Award Winning</div>
                  <div className="text-xs md:text-sm text-brand-dark/60">Recognized for excellence in clinical dentistry.</div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-brand-gray flex items-center justify-center text-brand-blue flex-shrink-0">
                  <Users size={20} className="md:w-6 md:h-6" />
                </div>
                <div>
                  <div className="font-bold text-brand-dark text-sm md:text-base">Patient Centric</div>
                  <div className="text-xs md:text-sm text-brand-dark/60">Focus on comfort and long-term oral wellness.</div>
                </div>
              </div>
            </div>

            <a href="#contact" className="btn-dark inline-flex items-center gap-3 py-2.5 md:py-3 text-sm md:text-base">
              Book a Consultation
              <ArrowRight size={18} className="md:w-5 md:h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Award, Users } from 'lucide-react';
