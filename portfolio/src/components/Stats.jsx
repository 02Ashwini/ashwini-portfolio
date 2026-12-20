import { motion } from "framer-motion";
import { stats } from "../data/content";

export default function Stats() {
  return (
    <section className="py-12 border-t border-line">
      <dl className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.value}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
          >
            <dt className="font-display text-4xl font-medium text-gradient">{s.value}</dt>
            <dd className="mt-2 text-sm text-muted leading-snug">{s.label}</dd>
          </motion.div>
        ))}
      </dl>
    </section>
  );
}
