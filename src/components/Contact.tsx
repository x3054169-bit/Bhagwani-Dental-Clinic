import { motion } from 'motion/react';
import { Clock, MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-brand-gray">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-brand-dark/40 mb-3 md:mb-4">Get In Touch</div>
            <h3 className="text-4xl md:text-7xl font-bold text-brand-dark mb-8 md:mb-12">
              Visit our clinic
            </h3>

            <div className="space-y-8 md:space-y-12">
              <div className="flex gap-4 md:gap-6">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-[24px] bg-white shadow-sm flex items-center justify-center text-brand-blue flex-shrink-0">
                  <MapPin size={24} className="md:w-8 md:h-8" />
                </div>
                <div>
                  <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-brand-dark/40 mb-1 md:mb-2">Location</div>
                  <a 
                    href="https://maps.app.goo.gl/v9D46W6Q6V6V6V6V6" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-lg md:text-xl font-bold text-brand-dark hover:text-brand-blue transition-colors leading-tight"
                  >
                    9, Annapurna Rd, near ICICI Bank, <br className="hidden md:block" /> Usha Nagar Main, Indore, MP 452009
                  </a>
                </div>
              </div>

              <div className="flex gap-4 md:gap-6">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-[24px] bg-white shadow-sm flex items-center justify-center text-brand-blue flex-shrink-0">
                  <Phone size={24} className="md:w-8 md:h-8" />
                </div>
                <div>
                  <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-brand-dark/40 mb-1 md:mb-2">Phone</div>
                  <a href="tel:+919893050515" className="text-2xl md:text-3xl font-bold text-brand-dark hover:text-brand-blue transition-colors">
                    +91 98930 50515
                  </a>
                </div>
              </div>

              <div className="flex gap-4 md:gap-6">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-[24px] bg-white shadow-sm flex items-center justify-center text-brand-blue flex-shrink-0">
                  <Clock size={24} className="md:w-8 md:h-8" />
                </div>
                <div>
                  <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-brand-dark/40 mb-1 md:mb-2">Clinic Timing</div>
                  <div className="text-lg md:text-xl font-bold text-brand-dark">
                    <div className="flex items-center gap-2">
                      Mon–Sat: 10:00 AM – 9:00 PM
                    </div>
                    <div className="text-red-500 mt-0.5 md:mt-1">
                      Sunday: Closed
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 md:mt-16 flex flex-col sm:flex-row gap-4 md:gap-6">
              <a href="tel:+919893050515" className="btn-dark flex items-center justify-center gap-3 text-base md:text-lg py-2.5 md:py-3">
                <Phone size={18} className="md:w-5 md:h-5" />
                <span>Call Now</span>
              </a>
              <a href="https://wa.me/919893050515?text=I%20want%20to%20book%20an%20appointment" target="_blank" rel="noopener noreferrer" className="btn-primary flex items-center justify-center gap-3 text-base md:text-lg border border-brand-gray py-2.5 md:py-3">
                <MessageCircle size={18} className="md:w-5 md:h-5" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[32px] md:rounded-[40px] overflow-hidden shadow-2xl border-4 md:border-8 border-white h-[350px] md:h-full min-h-[350px] md:min-h-[500px]"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14721.005348857043!2d75.83424268715817!3d22.7188977!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd8919970b65%3A0xb55f4ce4a98e8851!2sBhagwani%20Dental%20Clinic%20%26%20Implant%20Center!5e0!3m2!1sen!2sin!4v1775237219410!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Bhagwani Dental Clinic Map"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
