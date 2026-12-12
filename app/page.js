import React from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import SkillsGrid from "./components/Grid";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <SkillsGrid />
      <Projects />
      <Contact />
    </>
  );
}
