import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "Can tooth pain go away on its own?",
    answer: "Tooth pain usually indicates an underlying issue like decay or infection. While it might temporarily subside, the cause won't disappear without professional treatment."
  },
  {
    question: "What is tooth decay, and how can it be prevented?",
    answer: "Tooth decay is the destruction of enamel and formation of cavities caused by bacteria. Prevent it by brushing twice daily, flossing, and visiting your dentist regularly for professional cleanings."
  },
  {
    question: "What is tooth implantation?",
    answer: "A dental implant is a titanium post that acts as a tooth root, providing a strong foundation for fixed or removable replacement teeth that match your natural teeth."
  },
  {
    question: "What pain relief methods are used during dental procedures?",
    answer: "We use various methods including local anesthesia, sedation, and advanced painless injection techniques to ensure your comfort throughout every procedure."
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="section-padding bg-brand-dark text-white rounded-[32px] md:rounded-[40px] mx-4 md:mx-8 mb-8 md:mb-12">
      <div className="container mx-auto">
        <div className="mb-10 md:mb-16">
          <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest opacity-40 mb-3 md:mb-4">Common Questions</div>
          <h2 className="text-4xl md:text-7xl font-bold">Frequently Asked</h2>
        </div>

        <div className="max-w-4xl">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-white/10 last:border-0"
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <div
                className="w-full py-6 md:py-8 flex justify-between items-center text-left group cursor-pointer"
              >
                <h4 className="text-xl md:text-3xl font-bold group-hover:text-brand-blue transition-colors pr-6 md:pr-8">
                  {faq.question}
                </h4>
                <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-brand-blue transition-colors">
                  {activeIndex === index ? <Minus size={20} className="md:w-6 md:h-6" /> : <Plus size={20} className="md:w-6 md:h-6" />}
                </div>
              </div>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 md:pb-8 text-base md:text-lg text-white/60 leading-relaxed max-w-3xl">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
