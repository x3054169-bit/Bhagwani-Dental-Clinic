import { motion } from 'motion/react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

const services = [
  {
    title: "3D Scans & X-Rays",
    desc: "High-precision diagnostic imaging for accurate treatment planning.",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=1470&auto=format&fit=crop"
  },
  {
    title: "Dental Implants",
    desc: "Permanent, natural-looking tooth replacement solutions.",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=1074&auto=format&fit=crop"
  },
  {
    title: "Cosmetic Dentistry",
    desc: "Veneers, whitening, and smile makeovers for a perfect look.",
    image: "https://images.unsplash.com/photo-1667133295315-820bb6481730?q=80&w=687&auto=format&fit=crop"
  },
  {
    title: "Root Canal Therapy",
    desc: "Expert treatment to save damaged teeth and relieve pain.",
    image: "https://images.unsplash.com/photo-1667133295352-ef4c83620e8e?q=80&w=729&auto=format&fit=crop"
  }
];

export default function Services() {
  return (
    <section id="services" className="section-padding bg-brand-white">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-16 gap-6 md:gap-8">
          <div className="max-w-2xl">
            <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-brand-dark/40 mb-3 md:mb-4">Our Expertise</div>
            <h2 className="text-4xl md:text-7xl font-bold text-brand-dark">Comprehensive Care</h2>
          </div>
          <p className="text-base md:text-lg text-brand-dark/60 max-w-sm leading-relaxed">
            We offer a wide range of dental services using the latest technology to ensure the best outcomes for our patients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative rounded-[32px] md:rounded-[40px] overflow-hidden h-[350px] md:h-[500px] cursor-pointer bg-brand-gray"
            >
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/20 to-transparent flex flex-col justify-end p-6 md:p-10">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-2 md:mb-3">{service.title}</h4>
                  <p className="text-white/60 text-xs md:text-sm mb-4 md:mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-2">
                    {service.desc}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-white font-bold text-[10px] md:text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500">Learn More</span>
                    <div className="bg-white text-brand-dark p-2 md:p-3 rounded-xl md:rounded-2xl">
                      <ArrowUpRight size={16} className="md:w-5 md:h-5" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 md:mt-16 p-8 md:p-12 rounded-[32px] md:rounded-[40px] bg-brand-blue text-white flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
          <div className="flex items-center gap-4 md:gap-6 text-center md:text-left flex-col md:flex-row">
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-white/10 flex items-center justify-center">
              <ArrowRight size={24} className="md:w-8 md:h-8" />
            </div>
            <div>
              <h4 className="text-xl md:text-2xl font-bold">Not sure what you need?</h4>
              <p className="text-sm md:text-base opacity-70">Book a free consultation and we'll help you decide.</p>
            </div>
          </div>
          <a href="#contact" className="btn-primary whitespace-nowrap py-2.5 md:py-3 text-sm md:text-base w-full md:w-auto text-center">
            Book Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
