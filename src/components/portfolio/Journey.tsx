import { motion } from "framer-motion";
import { SectionTitle } from "./Reveal";

const items = [
  { t: "Hack The Box", d: "Practical cyber security and CTF challenges." },
  { t: "MERN Development", d: "End-to-end apps with MongoDB, Express, React, Node." },
  { t: "Linux", d: "Daily-driving Linux, shell scripting, system internals." },
  { t: "Networking", d: "TCP/IP, routing, packet analysis and lab practice." },
  { t: "Cyber Security", d: "Offensive & defensive foundations, tooling, mindset." },
  { t: "Open Source", d: "Reading real codebases and contributing where I can." },
  { t: "Self Projects", d: "Shipping personal builds to compound learning." },
];

export function Journey() {
  return (
    <section className="relative mx-auto max-w-[1400px] px-6 py-32 md:px-12 md:py-40">
      <SectionTitle kicker="Learning Journey" title="Currently studying, always building." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <motion.div
            key={it.t}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.08 }}
            className="group relative overflow-hidden rounded-3xl glass p-6"
          >
            <div className="flex items-baseline justify-between">
              <h3 className="text-xl font-medium tracking-tight text-ink">{it.t}</h3>
              <span className="text-[10px] uppercase tracking-[0.3em] text-ink/40">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <p className="mt-2 text-sm text-ink/60">{it.d}</p>
            <div className="mt-6 h-px w-full bg-gradient-to-r from-ink/20 via-transparent to-transparent" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}