import { createFileRoute } from "@tanstack/react-router";
import { Background } from "@/components/portfolio/Background";
import { Cursor } from "@/components/portfolio/Cursor";
import { Nav } from "@/components/portfolio/Nav";
import { Loader } from "@/components/portfolio/Loader";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Timeline } from "@/components/portfolio/Timeline";
import { Journey } from "@/components/portfolio/Journey";
import { Certificates } from "@/components/portfolio/Certificates";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { useLenis } from "@/hooks/use-lenis";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arsan Acharya — Cyber Security & Full-Stack Developer" },
      { name: "description", content: "Portfolio of Arsan Acharya — a Nepal-based computer science student building secure, elegant web experiences with the MERN stack." },
      { property: "og:title", content: "Arsan Acharya — Portfolio" },
      { property: "og:description", content: "Cyber security student and full-stack developer crafting cinematic, minimal web experiences." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useLenis();
  return (
    <main className="relative min-h-screen text-ink">
      <Loader />
      <Background />
      <Cursor />
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Timeline />
      <Journey />
      <Certificates />
      <Contact />
      <Footer />
    </main>
  );
}