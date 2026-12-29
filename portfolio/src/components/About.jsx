import { motion } from "framer-motion";
import { about, profile } from "../data/content";

export default function About() {
  return (
    <section id="about" className="py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-[280px_1fr] lg:grid-cols-[340px_1fr] gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto w-64 md:w-full"
        >
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary/30 to-accent/10 blur-2xl" />
          <img
            src={about.photo}
            alt={`${profile.name}, software engineer`}
            width="720"
            height="720"
            loading="lazy"
            className="relative w-full aspect-square object-cover rounded-[1.75rem] border border-line"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <p className="mono-label mb-3">About</p>
          <h2 className="font-display text-3xl md:text-4xl font-medium mb-6">
            {about.heading}
          </h2>
          <div className="space-y-4 text-muted leading-relaxed max-w-2xl">
            {about.paragraphs.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <p className="mt-6 text-sm text-ink">
            {profile.location} · {profile.relocation}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
