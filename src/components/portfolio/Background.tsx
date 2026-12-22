import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";

export function Background() {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const smx = useSpring(mx, { stiffness: 60, damping: 20 });
  const smy = useSpring(my, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth);
      my.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  const bx = useTransform(smx, [0, 1], ["-8%", "8%"]);
  const by = useTransform(smy, [0, 1], ["-8%", "8%"]);
  const bx2 = useTransform(smx, [0, 1], ["10%", "-10%"]);
  const by2 = useTransform(smy, [0, 1], ["6%", "-6%"]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-ivory">
      <motion.div
        style={{ x: bx, y: by }}
        className="absolute -top-40 -left-40 h-[70vh] w-[70vh] rounded-full blur-3xl opacity-70"
      >
        <div className="h-full w-full rounded-full bg-soft-purple/50 animate-drift" />
      </motion.div>
      <motion.div
        style={{ x: bx2, y: by2 }}
        className="absolute top-1/3 -right-40 h-[80vh] w-[80vh] rounded-full blur-3xl opacity-60"
      >
        <div className="h-full w-full rounded-full bg-muted-orange/45 animate-drift" />
      </motion.div>
      <motion.div
        style={{ x: bx, y: by2 }}
        className="absolute -bottom-40 left-1/3 h-[75vh] w-[75vh] rounded-full blur-3xl opacity-55"
      >
        <div className="h-full w-full rounded-full bg-deep-blue/40 animate-drift" />
      </motion.div>

      {/* grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--ink) 1px, transparent 1px), linear-gradient(to bottom, var(--ink) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      {/* noise */}
      <div className="absolute inset-0 noise-overlay" />
    </div>
  );
}