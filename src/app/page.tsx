import Hero from "@/components/Hero";
import { About, Awards, Education, Experience, Patents, Publications, Research, Service, Skills } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Research />
      <Education />
      <Publications />
      <Patents />
      <Experience />
      <Service />
      <Skills />
      <Awards />
    </>
  );
}
