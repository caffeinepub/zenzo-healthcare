import { motion } from "motion/react";

const stats = [
  { value: "50+", label: "Corporate Partners" },
  { value: "200+", label: "Health Sessions" },
  { value: "10,000+", label: "Employees Reached" },
];

export default function StatsBar() {
  return (
    <section className="bg-primary py-14 px-6 grain-overlay">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <span className="text-5xl font-bold text-primary-foreground font-display mb-2">
              {stat.value}
            </span>
            <span className="text-sm font-medium text-primary-foreground/70 uppercase tracking-widest">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
