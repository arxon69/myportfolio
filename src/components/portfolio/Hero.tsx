import { motion } from "framer-motion";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { MagneticButton } from "./MagneticButton";

const roles = [
  "Cyber Security Student",
  "Full Stack Web Developer",
  "MERN Stack Developer",
  "Problem Solver",
  "Technology Enthusiast",
];

const name = "ARSAN ACHARYA";

export function Hero() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden">
      <FloatingPanels />
      <div className="relative mx-auto flex min-h-screen max-w-[1400px] flex-col justify-center px-6 pt-32 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.8 }}
          className="mb-8 inline-flex w-fit items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-ink/60"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-muted-orange/70" />
            <span className="relative h-2 w-2 rounded-full bg-muted-orange" />
          </span>
          Portfolio · 2026
        </motion.div>

        <h1 className="font-display text-[15vw] md:text-[10.5vw] leading-[0.88] tracking-[-0.05em] text-ink font-medium">
          {name.split(" ").map((word, wi) => (
            <span key={wi} className="mr-[0.15em] inline-block whitespace-nowrap">
              {word.split("").map((ch, i) => (
                <span key={i} className="inline-block overflow-hidden align-top">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{
                      delay: 1.7 + (wi * 6 + i) * 0.04,
                      duration: 0.9,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {ch}
                  </motion.span>
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div className="mt-10 flex flex-col gap-10 md:mt-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-lg">
            <div className="h-8 md:h-10 overflow-hidden text-lg md:text-2xl font-medium text-ink/85">
              <motion.div
                animate={{ y: `-${idx * 100}%` }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                {roles.map((r) => (
                  <div key={r} className="h-8 md:h-10 leading-8 md:leading-10">
                    {r}
                  </div>
                ))}
              </motion.div>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.4, duration: 0.8 }}
              className="mt-4 flex items-center gap-2 text-sm text-ink/55"
            >
              <MapPin className="h-4 w-4" />
              Based in Kathmandu, Nepal — available worldwide
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 0.8 }}
            className="flex flex-wrap gap-3"
          >
            <MagneticButton href="#work" variant="primary">
              View Projects <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost">
              <Download className="h-4 w-4" /> Download Resume
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.35em] text-ink/40"
        >
          <div className="flex flex-col items-center gap-2">
            <span>Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="h-8 w-px bg-ink/30"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FloatingPanels() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: -8 }}
        animate={{ opacity: 1, y: 0, rotate: -8 }}
        transition={{ delay: 2.2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-24 right-[6%] hidden md:block"
      >
        <div className="glass w-56 rounded-3xl p-5 animate-float-slow">
          <div className="text-[10px] uppercase tracking-[0.3em] text-ink/50">Now</div>
          <div className="mt-3 text-sm text-ink">
            Studying <span className="font-medium">Cyber Security</span> and building with the MERN stack.
          </div>
          <div className="mt-4 flex -space-x-1">
            {["#3b5bdb", "#a78bfa", "#f59e0b"].map((c) => (
              <span key={c} className="h-5 w-5 rounded-full border-2 border-ivory" style={{ background: c }} />
            ))}
          </div>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 60, rotate: 6 }}
        animate={{ opacity: 1, y: 0, rotate: 6 }}
        transition={{ delay: 2.4, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-32 left-[4%] hidden lg:block"
      >
        <div className="glass w-44 rounded-3xl p-4 animate-float-slow" style={{ animationDelay: "-3s" }}>
          <div className="text-[10px] uppercase tracking-[0.3em] text-ink/50">Focus</div>
          <div className="mt-2 text-lg font-medium text-ink">MERN · Security</div>
        </div>
      </motion.div>
    </>
  );
}