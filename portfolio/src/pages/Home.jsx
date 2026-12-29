import Hero from "../components/Hero";
import Stats from "../components/Stats";
import TrustedTech from "../components/TrustedTech";
import FeaturedProject from "../components/FeaturedProject";
import OtherProjects from "../components/OtherProjects";
import WhatIBuild from "../components/WhatIBuild";
import About from "../components/About";
import Experience from "../components/Experience";
import Achievement from "../components/Achievement";
import Skills from "../components/Skills";
import CurrentStatus from "../components/CurrentStatus";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <TrustedTech />
      <FeaturedProject />
      <OtherProjects />
      <WhatIBuild />
      <About />
      <Experience />
      <Achievement />
      <Skills />
      <CurrentStatus />
      <Contact />
    </>
  );
}
