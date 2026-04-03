import { motion } from 'motion/react';
import { CheckCircle2, ShieldCheck, Zap, Heart, Award, Users } from 'lucide-react';

const features = [
  { icon: <Award className="text-brand-blue" />, title: "Experienced Doctor", desc: "Dr. Himanshu Bhagwani brings years of clinical expertise and precision." },
  { icon: <Zap className="text-brand-blue" />, title: "Painless Procedures", desc: "We use advanced techniques to ensure your comfort throughout the treatment." },
  { icon: <Heart className="text-brand-blue" />, title: "Affordable Pricing", desc: "Quality dental care that fits your budget with transparent billing." },
  { icon: <ShieldCheck className="text-brand-blue" />, title: "Modern Equipment", desc: "Equipped with the latest dental technology for accurate diagnosis." },
  { icon: <Users className="text-brand-blue" />, title: "Friendly Staff", desc: "Our cooperative team ensures a smooth and pleasant clinic visit." },
  { icon: <CheckCircle2 className="text-brand-blue" />, title: "Sterilized Environment", desc: "We follow strict hygiene protocols for your safety and well-being." },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-brand-white">
      <div className="container mx-auto">
        <div className="mb-10 md:mb-16">
          <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-brand-dark/40 mb-3 md:mb-4">Why Choose Us</div>
          <h3 className="text-4xl md:text-7xl font-bold text-brand-dark leading-tight">Setting new standards</h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {features.map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 md:p-10 rounded-[32px] md:rounded-[40px] bg-brand-gray border border-brand-gray/50 flex flex-col gap-4 md:gap-6 group hover:bg-white hover:shadow-xl hover:shadow-brand-dark/5 transition-all duration-500"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-white flex items-center justify-center flex-shrink-0 shadow-sm group-hover:bg-brand-blue group-hover:text-white transition-colors duration-500">
                {item.icon}
              </div>
              <div>
                <h4 className="text-xl md:text-2xl font-bold text-brand-dark mb-2 md:mb-3">{item.title}</h4>
                <p className="text-sm md:text-base text-brand-dark/60 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
