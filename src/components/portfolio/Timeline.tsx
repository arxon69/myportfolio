import { motion } from "framer-motion";
import { SectionTitle } from "./Reveal";

const steps = [
  { year: "2019", title: "SEE", desc: "Completed School Education." },
  { year: "2021", title: "+2 Science", desc: "Higher secondary in Science stream." },
  { year: "Now", title: "BSc Computer Science", desc: "Deepening core CS, systems and security.", active: true },
  { year: "Next", title: "Cyber Security Engineer", desc: "Offensive & defensive security specialization." },
  { year: "Next", title: "Full Stack Developer", desc: "Shipping production-grade web platforms." },
  { year: "Later", title: "Government IT Officer", desc: "Serving public infrastructure and citizens." },
];

export function Timeline() {
  return (
    <section id="journey" className="relative mx-auto max-w-[1400px] px-6 py-32 md:px-12 md:py-40">
      <SectionTitle kicker="Timeline" title="From student to engineer." subtitle="An evolving path across education, discipline and craft." />
      <div className="relative">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-ink/25 to-transparent" />
        <div className="space-y-14 md:space-y-24">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex flex-col md:flex-row md:items-center gap-6 md:gap-16 ${
                i % 2 === 0 ? "md:justify-start" : "md:flex-row-reverse md:justify-start"
              }`}
            >
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex h-4 w-4 items-center justify-center">
                <div className={`h-3 w-3 rounded-full ${s.active ? "bg-muted-orange" : "bg-ink/30"}`} />
                {s.active && <div className="absolute h-6 w-6 rounded-full bg-muted-orange/30 animate-ping" />}
              </div>
              <div className={`pl-12 md:pl-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                <div className="text-[10px] uppercase tracking-[0.35em] text-ink/45">{s.year}</div>
                <h3 className="mt-2 text-2xl md:text-3xl font-medium tracking-tight text-ink">{s.title}</h3>
                <p className="mt-2 text-sm md:text-base text-ink/60">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}