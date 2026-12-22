import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { SectionTitle } from "./Reveal";

const certs = [
  { name: "Introduction to Cyber Security", org: "Self-paced" },
  { name: "MERN Stack Fundamentals", org: "Online Course" },
  { name: "Linux Essentials", org: "Community Lab" },
  { name: "Networking Basics", org: "Coursework" },
];

export function Certificates() {
  return (
    <section className="relative mx-auto max-w-[1400px] px-6 py-32 md:px-12 md:py-40">
      <SectionTitle kicker="Recognition" title="Certificates & credentials." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {certs.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-3xl glass p-6"
          >
            <Award className="h-6 w-6 text-deep-blue" />
            <div className="mt-6 text-lg font-medium tracking-tight text-ink">{c.name}</div>
            <div className="mt-1 text-xs uppercase tracking-[0.3em] text-ink/45">{c.org}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}