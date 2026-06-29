import Background from "@/components/fx/Background";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Ticker from "@/components/sections/Ticker";
import Services from "@/components/sections/Services";
import Work from "@/components/sections/Work";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Background />
      <Nav />
      <Hero />
      <Ticker />
      <Services />
      <Work />
      <About />
      <Contact />
      <Footer />
    </>
  );
}
