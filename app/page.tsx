import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Simulation } from "@/components/Simulation";
import { Features } from "@/components/Features";
import { Showcase } from "@/components/Showcase";
import { Downloads } from "@/components/Downloads";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";

export default function Home() {
  return (
    <main className="flex-1">
      <Header />
      <Hero />

      <section id="product" className="pt-6 sm:pt-10">
        <Reveal>
          <Simulation />
        </Reveal>
      </section>

      <Features />
      <Showcase />
      <Downloads />
      <Footer />
    </main>
  );
}
