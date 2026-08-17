import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Services from "@/components/Services";
import FeaturedTents from "@/components/FeaturedTents";

export default function Home() {
  return (
    <main>
      <Hero />
      <Intro />
      <Services />
      <FeaturedTents />
    </main>
  );
}
