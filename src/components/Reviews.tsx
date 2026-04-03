import { motion } from 'motion/react';
import { Star, Quote, ArrowUpRight } from 'lucide-react';

const reviews = [
  {
    name: "Rahul Sharma",
    text: "Smooth and painless experience. Dr. Himanshu explained everything clearly before starting the RCT. Highly recommended!",
    rating: 5
  },
  {
    name: "Priya Verma",
    text: "Professional and cooperative staff. The clinic is very clean and modern. My dental implant procedure was very comfortable.",
    rating: 5
  },
  {
    name: "Amit Jain",
    text: "Affordable and genuine pricing. Unlike other clinics, they don't suggest unnecessary treatments. Very honest doctor.",
    rating: 5
  },
  {
    name: "Sneha Gupta",
    text: "Best dental clinic in Indore! I got my braces done here and the results are amazing. Very friendly environment.",
    rating: 5
  }
];

export default function Reviews() {
  return (
    <section id="reviews" className="section-padding bg-brand-white overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-16 gap-6 md:gap-8">
          <div className="max-w-2xl">
            <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-brand-dark/40 mb-3 md:mb-4">Patient Stories</div>
            <h3 className="text-4xl md:text-7xl font-bold text-brand-dark leading-tight">
              Trusted by patients
            </h3>
          </div>
          <div className="flex items-center gap-4 bg-brand-gray px-6 md:px-8 py-3 md:py-4 rounded-2xl md:rounded-3xl border border-brand-gray/50">
            <div className="flex text-brand-dark">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} className="md:w-5 md:h-5" fill="currentColor" />)}
            </div>
            <div className="font-bold text-brand-dark text-lg md:text-xl">5.0 Rating</div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-10 rounded-[40px] bg-brand-gray border border-brand-gray relative group hover:bg-brand-dark hover:text-white transition-all duration-500"
            >
              <Quote className="absolute top-8 right-8 opacity-10" size={48} />
              <div className="flex text-yellow-500 mb-6 group-hover:text-yellow-400 transition-colors">
                {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-lg font-medium mb-8 leading-relaxed relative z-10">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-blue text-white flex items-center justify-center font-bold text-lg">
                  {review.name[0]}
                </div>
                <div className="font-bold text-lg">{review.name}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href="https://www.google.com/maps/place/Bhagwani+Dental+Clinic+%26+Implant+Center/@22.7188977,75.8342426,15z/data=!4m8!3m7!1s0x3962fd8919970b65:0xb55f4ce4a98e8851!8m2!3d22.7188977!4d75.8342426!9m1!1b1!16s%2Fg%2F11f_v_v_v_?entry=ttu" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-brand-dark font-bold text-lg hover:underline flex items-center justify-center gap-2"
          >
            View all 113+ Google Reviews <ArrowUpRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
