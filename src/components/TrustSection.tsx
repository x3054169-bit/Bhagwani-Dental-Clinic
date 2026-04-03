import { motion } from 'motion/react';

export default function TrustSection() {
  const stats = [
    { value: "5.0", label: "Google Rating" },
    { value: "113+", label: "Happy Patients" },
    { value: "10+", label: "Years Exp." },
    { value: "100%", label: "Painless Care" },
  ];

  return (
    <section className="py-10 md:py-16 bg-brand-blue text-white rounded-[32px] md:rounded-[40px] mx-4 md:mx-8 mb-8 md:mb-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="text-3xl md:text-5xl font-black mb-1 md:mb-2 tracking-tighter uppercase">{stat.value}</div>
              <div className="text-[10px] md:text-xs opacity-60 uppercase tracking-widest font-bold">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
