import About from "@/components/About";
import Audience from "@/components/Audience";
import Contact from "@/components/Contact";
import Cooperation from "@/components/Cooperation";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Materials from "@/components/Materials";
import Process from "@/components/Process";
import Results from "@/components/Results";
import Solution from "@/components/Solution";
import Team from "@/components/Team";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only skip-link">
        Przejdź do treści
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Audience />
        <Cooperation />
        <Process />
        <Solution />
        <Materials />
        <Results />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
