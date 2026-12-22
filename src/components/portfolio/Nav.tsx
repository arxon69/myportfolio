import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";

const links = [
  { label: "About", to: "#about" },
  { label: "Skills", to: "#skills" },
  { label: "Work", to: "#work" },
  { label: "Journey", to: "#journey" },
  { label: "Contact", to: "#contact" },
];

export function Nav() {
  const { scrollYProgress } = useScroll();
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.div
        style={{ width }}
        className="fixed left-0 top-0 z-50 h-[2px] bg-gradient-to-r from-deep-blue via-soft-purple to-muted-orange"
      />
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed left-1/2 top-4 z-50 -translate-x-1/2 w-[min(94%,900px)]"
      >
        <div className="glass-strong flex items-center justify-between rounded-full px-4 py-2.5 md:px-6">
          <a href="#top" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-ivory text-[10px] font-bold">
              A
            </span>
            <span>Arsan</span>
          </a>
          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.to}
                href={l.to}
                className="relative rounded-full px-3.5 py-1.5 text-sm text-ink/70 transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="hidden md:inline-flex items-center rounded-full bg-ink px-4 py-1.5 text-xs font-medium text-ivory hover:opacity-90 transition"
          >
            Let's talk
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden rounded-full p-2 text-ink"
            aria-label="menu"
          >
            <div className="space-y-1.5">
              <span className="block h-px w-5 bg-ink" />
              <span className="block h-px w-5 bg-ink" />
            </div>
          </button>
        </div>
        {open && (
          <div className="md:hidden mt-2 glass rounded-2xl p-3 flex flex-col">
            {links.map((l) => (
              <a
                key={l.to}
                href={l.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-2 text-sm hover:bg-sand"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </motion.header>
    </>
  );
}