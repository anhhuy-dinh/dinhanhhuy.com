import Hero from "@/components/Hero";
import { About, Awards, Education, Experience, Patents, Publications, Service, Skills } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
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
