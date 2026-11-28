import Hero from "../components/sections/Hero";
import SelectedWork from "../components/sections/SelectedWork";
import Lab from "../components/sections/Lab";
import HowIWork from "../components/sections/HowIWork";
import Capabilities from "../components/sections/Capabilities";
import Experience from "../components/sections/Experience";
import UniversityTeaser from "../components/sections/UniversityTeaser";
import Contact from "../components/sections/Contact";
import { usePageTitle } from "../lib/usePageTitle";

const HomePage = () => {
  usePageTitle();
  return (
    <>
      <Hero />
      <SelectedWork />
      <Lab />
      <HowIWork />
      <Capabilities />
      <Experience />
      <UniversityTeaser />
      <Contact />
    </>
  );
};

export default HomePage;
