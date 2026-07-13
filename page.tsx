
import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import About from "@/components/home/About";
import Services from "@/components/home/Services";
import Industries from "@/components/home/Industries";
import WhyQuadpack from "@/components/home/WhyQuadpack";
import Process from "@/components/home/Process";
import CTA from "@/components/home/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Services />
      <Industries />
      <WhyQuadpack />
      <Process />
      <CTA />
    </>
  );
}

