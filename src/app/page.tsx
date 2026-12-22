import Hero from "@/components/Hero";
import { About, Awards, Education, Experience, Publications, Service, Skills } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Education />
      <Publications />
      <Experience />
      <Service />
      <Skills />
      <Awards />
    </>
  );
}
