import { motion } from "framer-motion";
import { ArrowUpRight, Github, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { SectionTitle } from "./Reveal";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const isSubmitting = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting.current) return;

    isSubmitting.current = true;
    setStatus("sending");

    const form = event.currentTarget;

    try {
      const formData = new FormData(form);
      formData.set("form-name", "portfolio-feedback");

      const body = new URLSearchParams();
      formData.forEach((value, key) => body.append(key, String(value)));

      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });

      if (!response.ok) {
        throw new Error(`Contact form submission failed (${response.status})`);
      }

      setStatus("sent");
      form.reset();
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus("error");
    } finally {
      isSubmitting.current = false;
    }
  }

  return (
    <section id="contact" className="relative mx-auto max-w-[1400px] px-6 py-32 md:px-12 md:py-40">
      <SectionTitle
        kicker="Contact"
        title="Let's build something."
        subtitle="Available for internships, collaborations and thoughtful conversations."
      />
      <div className="grid gap-10 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-5 space-y-6">
          <InfoRow
            icon={<Mail className="h-4 w-4" />}
            label="Email"
            value="arsanacharya063@gmail.com"
            href="mailto:arsanacharya063@gmail.com"
          />
          <InfoRow
            icon={<Phone className="h-4 w-4" />}
            label="Phone"
            value="+977 9745253371"
            href="tel:+9779745253371"
          />
          <InfoRow
            icon={<MapPin className="h-4 w-4" />}
            label="Location"
            value="Kathmandu, Nepal"
          />
          <div className="pt-4 flex gap-3">
            {[
              {
                i: <Github className="h-4 w-4" />,
                l: "GitHub",
                href: "https://github.com/arxon69",
              },
              {
                i: <Linkedin className="h-4 w-4" />,
                l: "LinkedIn",
                href: "https://www.linkedin.com/in/arsan-acharya-70b962230/",
              },
              {
                i: <Instagram className="h-4 w-4" />,
                l: "Instagram",
                href: "https://www.instagram.com/arsan_acharya/",
              },
            ].map((s) => (
              <a
                key={s.l}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm text-ink hover:bg-ivory"
              >
                {s.i} {s.l}
              </a>
            ))}
          </div>
        </div>
        <motion.form
          name="portfolio-feedback"
          method="POST"
          action="/__forms.html"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="md:col-span-7 glass-strong rounded-3xl p-6 md:p-10 space-y-5"
        >
          <input type="hidden" name="form-name" value="portfolio-feedback" />
          <div hidden>
            <label>
              Don't fill this out:
              <input name="bot-field" />
            </label>
          </div>
          <Field label="Your name" name="name" placeholder="Jane Doe" required />
          <Field label="Email" name="email" type="email" placeholder="jane@studio.com" />
          <Field
            label="Message"
            name="message"
            as="textarea"
            placeholder="Tell me about your idea…"
            required
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-ivory hover:opacity-90 disabled:opacity-50"
          >
            {status === "sending"
              ? "Sending..."
              : status === "sent"
                ? "Message sent!"
                : status === "error"
                  ? "Try again"
                  : "Send message"}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </button>
          {status === "sent" && (
            <p aria-live="polite" className="text-sm text-green-700">
              Thank you! Your message has been received.
            </p>
          )}
          {status === "error" && (
            <p aria-live="polite" className="text-sm text-red-600">
              Something went wrong. Please try again.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}

function InfoRow({
  icon,
  label,
  value,
  href,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="glass rounded-2xl p-5 flex items-center gap-4 hover:bg-ivory transition">
      <div className="grid h-10 w-10 place-items-center rounded-full bg-ink text-ivory">{icon}</div>
      <div>
        <div className="text-[10px] uppercase tracking-[0.3em] text-ink/45">{label}</div>
        <div className="text-base font-medium text-ink">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href}>{inner}</a> : inner;
}

function Field({
  label,
  name,
  type = "text",
  as,
  placeholder,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  as?: "textarea";
  placeholder?: string;
  required?: boolean;
}) {
  const common =
    "w-full bg-transparent border-b border-ink/15 focus:border-ink outline-none py-3 text-base text-ink placeholder:text-ink/30 transition";
  return (
    <label className="block">
      <div className="text-[10px] uppercase tracking-[0.3em] text-ink/45">{label}</div>
      {as === "textarea" ? (
        <textarea
          name={name}
          rows={4}
          placeholder={placeholder}
          className={common}
          required={required}
        />
      ) : (
        <input
          name={name}
          type={type}
          placeholder={placeholder}
          className={common}
          required={required}
        />
      )}
    </label>
  );
}
