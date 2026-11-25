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
import { homeJsonLd } from "@/lib/seo";

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd).replace(/</g, "\\u003c") }}
      />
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
