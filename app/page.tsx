import About from "@/components/About";
import Cap from "@/components/Cap";
import Contact from "@/components/Contact";
import Details from "@/components/Details";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import MobileDock from "@/components/MobileDock";
import MotionFX from "@/components/MotionFX";
import Nav from "@/components/Nav";

export default function Page() {
  return (
    <>
      <MotionFX />
      <Nav />
      <main id="top">
        <Hero />
        <Marquee />
        <About />
        <Details />
        <Cap />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileDock />
    </>
  );
}
