import { motion } from "framer-motion";
import portrait from "@/assets/image.png";
import { SectionTitle, Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-[1400px] px-6 py-32 md:px-12 md:py-40">
      <SectionTitle
        kicker="About"
        title="Building calm, considered software."
        subtitle="I'm a Computer Science student from Nepal exploring the intersection of secure systems and beautifully engineered interfaces."
      />
      <div className="grid gap-14 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-5 relative">
          <div className="relative aspect-[4/5] w-full">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-soft-purple/40 via-muted-orange/30 to-deep-blue/40 blur-2xl"
            />
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full w-full overflow-hidden rounded-[2rem] glass-strong"
            >
              <img
                src={portrait}
                alt="Arsan Acharya"
                className="h-full w-full object-cover object-[center_20%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ivory/40 via-transparent to-transparent" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-8 -right-6 glass rounded-2xl p-4 w-44"
            >
              <div className="text-[10px] uppercase tracking-[0.3em] text-ink/50">Location</div>
              <div className="mt-1 text-sm font-medium text-ink">Kathmandu, Nepal</div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -left-6 glass rounded-2xl p-4"
            >
              <div className="text-[10px] uppercase tracking-[0.3em] text-ink/50">Studying</div>
              <div className="mt-1 text-sm font-medium text-ink">BSc Computer Science</div>
            </motion.div>
          </div>
        </div>
        <div className="md:col-span-7 md:pl-8">
          <Reveal>
            <p className="text-2xl md:text-3xl font-medium leading-[1.25] tracking-tight text-ink">
              I design and build web experiences that feel effortless — driven by curiosity in <span className="text-deep-blue">security</span>, <span className="text-soft-purple">systems</span>, and <span className="text-muted-orange">craft</span>.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 text-base md:text-lg text-ink/65 leading-relaxed">
              My goal is to combine engineering discipline with a designer's eye — shipping products that are secure by default, thoughtfully animated, and quietly powerful. I'm currently deepening my knowledge across the MERN stack, Linux internals, and offensive security.
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              ["React", "Frontend"],
              ["Node.js", "Backend"],
              ["Express", "APIs"],
              ["MongoDB", "Database"],
              ["Linux", "Systems"],
              ["Networking", "Infra"],
            ].map(([k, v], i) => (
              <Reveal key={k} delay={0.05 * i}>
                <div className="glass rounded-2xl p-4">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-ink/45">{v}</div>
                  <div className="mt-1 font-medium text-ink">{k}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}