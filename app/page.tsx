import Intro from "@/components/Intro";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Signature from "@/components/Signature";
import MenuSection from "@/components/MenuSection";
import Space from "@/components/Space";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";

export default function Home() {
  return (
    <>
      <Intro />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Signature />
        <MenuSection />
        <Space />
        <Visit />
      </main>
      <Footer />
      <MobileCTA />
    </>
  );
}
