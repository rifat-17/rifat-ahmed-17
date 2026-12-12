import Hero from "@/components/Hero";
import AboutMe from "@/components/AboutMe";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      {/* 00: Hero Section */}
      <Hero />

      {/* 01: About Me Section */}
      <AboutMe />

      {/* 02: Skills Section */}
      <Skills />

      {/* 03: Projects Section */}
      <Projects />

      {/* 04: Contact Section */}
      <Contact />
    </>
  );
}
