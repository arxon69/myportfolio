import { motion } from "framer-motion";
import { SectionTitle } from "./Reveal";

const skills = [
  "HTML", "CSS", "JavaScript", "React", "Node.js", "Express",
  "MongoDB", "Git", "GitHub", "Tailwind", "C", "C++",
  "Python", "Linux", "Networking", "Cyber Security", "Responsive", "REST APIs",
];

export function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-[1400px] px-6 py-32 md:px-12 md:py-40">
      <SectionTitle
        kicker="Toolkit"
        title="Tools I reach for."
        subtitle="A calm collection of the technologies I use daily, and the ones I'm actively growing into."
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {skills.map((s, i) => (
          <motion.div
            key={s}
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: (i % 6) * 0.05 + Math.floor(i / 6) * 0.08 }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-2xl glass p-5 aspect-square flex flex-col justify-between"
          >
            <div className="text-[10px] uppercase tracking-[0.3em] text-ink/40">
              {String(i + 1).padStart(2, "0")}
            </div>
            <div className="text-lg font-medium tracking-tight text-ink">{s}</div>
            <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-soft-purple/40 to-muted-orange/30 blur-2xl opacity-0 group-hover:opacity-100 transition duration-500" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}