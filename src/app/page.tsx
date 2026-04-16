import CustomCursor from "@/components/CustomCursor";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Showreel from "@/components/Showreel";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <div className="film-grain" />

      <main>
        <Hero />
        <Manifesto />
        <Showreel />
        <About />
        <Footer />
      </main>
    </>
  );
}
