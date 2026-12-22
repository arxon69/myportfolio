import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { SectionTitle } from "./Reveal";

type Project = {
  title: string;
  desc: string;
  tags: string[];
  hue: string;
  liveUrl?: string;
};

const projects: Project[] = [
  {
    title: "Nexora",
    desc: "A web browser designed to make everyday browsing simple and intuitive.",
    tags: ["Web Browser"],
    hue: "from-deep-blue/60 to-soft-purple/50",
  },
  {
    title: "PhishGuard",
    desc: "A browser extension that detects phishing emails and helps users stay safe.",
    tags: ["Browser Extension", "Cybersecurity"],
    hue: "from-soft-purple/50 to-muted-orange/50",
  },
  {
    title: "School Management",
    desc: "A platform for managing school classes, staff, attendance, and results.",
    tags: ["Education"],
    hue: "from-muted-orange/50 to-deep-blue/50",
  },
  {
    title: "EcoMart",
    desc: "A sustainable e-commerce concept with clean checkout flows.",
    tags: ["E-commerce", "Sustainability"],
    hue: "from-soft-purple/60 to-deep-blue/50",
    liveUrl: "https://ecomartbyarsan.netlify.app/",
  },
  {
    title: "Gas Leakage Detection",
    desc: "Sensor-based safety project with instant notifications.",
    tags: ["IoT"],
    hue: "from-muted-orange/60 to-deep-blue/50",
  },
];

export function Projects() {
  return (
    <section id="work" className="relative mx-auto max-w-[1400px] px-6 py-32 md:px-12 md:py-40">
      <SectionTitle
        kicker="Selected Work"
        title="Things I've been building."
        subtitle="A living archive of experiments, coursework, and shipped ideas."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8 }}
            className="group relative overflow-hidden rounded-3xl glass p-6 md:p-8"
          >
            <div
              className={`relative mb-6 h-56 md:h-72 overflow-hidden rounded-2xl bg-gradient-to-br ${p.hue}`}
            >
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: "radial-gradient(circle at 30% 30%, white 1px, transparent 1px)",
                  backgroundSize: "12px 12px",
                }}
              />
              <div className="absolute inset-0 grid place-items-center text-6xl md:text-8xl font-display font-medium tracking-tighter text-ivory/90 mix-blend-overlay">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="absolute inset-0 noise-overlay" />
            </div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl md:text-3xl font-medium tracking-tight text-ink">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm md:text-base text-ink/60 max-w-md">{p.desc}</p>
              </div>
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-ivory transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-ink/10 bg-ivory/60 px-3 py-1 text-xs text-ink/70"
                >
                  {t}
                </span>
              ))}
              <div className="ml-auto flex items-center gap-2">
                <a
                  href="https://github.com/arxon69"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full glass px-3 py-1.5 text-xs text-ink hover:bg-ivory"
                >
                  <Github className="h-3.5 w-3.5" /> Code
                </a>
                <a
                  href={p.liveUrl ?? "#"}
                  target={p.liveUrl ? "_blank" : undefined}
                  rel={p.liveUrl ? "noreferrer" : undefined}
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-xs text-ivory hover:opacity-90"
                >
                  Live <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
