export function Footer() {
  return (
    <footer className="relative border-t border-ink/10">
      <div className="mx-auto max-w-[1400px] px-6 py-14 md:px-12 grid gap-8 md:grid-cols-3 items-end">
        <div>
          <div className="font-display text-3xl md:text-4xl tracking-tight text-ink">Arsan Acharya</div>
          <div className="mt-2 text-sm text-ink/50">Cyber security student · Full-stack developer</div>
        </div>
        <div className="text-sm text-ink/60">
          Kathmandu, Nepal — <a href="mailto:arsanacharya063@gmail.com" className="underline underline-offset-4 hover:text-ink">arsanacharya063@gmail.com</a>
        </div>
        <div className="md:text-right text-xs uppercase tracking-[0.3em] text-ink/40">
          © {new Date().getFullYear()} — Crafted with care
        </div>
      </div>
      <div className="relative overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee text-[18vw] md:text-[14vw] font-display font-medium tracking-[-0.06em] leading-none text-ink/[0.07] select-none">
          <span className="pr-16">ARSAN · ACHARYA · ARSAN · ACHARYA ·</span>
          <span className="pr-16">ARSAN · ACHARYA · ARSAN · ACHARYA ·</span>
        </div>
      </div>
    </footer>
  );
}