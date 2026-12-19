import { About } from "@/components/About";
import { AlvasSpotlight } from "@/components/AlvasSpotlight";
import { Hero } from "@/components/Hero";
import { Legacy } from "@/components/Legacy";

export default function Home() {
  return (
    <>
      <Hero />
      <AlvasSpotlight />
      <About />
      <Legacy />
    </>
  );
}
