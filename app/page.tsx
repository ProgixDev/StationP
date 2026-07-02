import Header from "@/components/layouts/Header";
import Footer from "@/components/layouts/Footer";
import Hero from "@/components/sections/Hero";
import MapSection from "@/components/sections/MapSection";
import Trouver from "@/components/sections/Trouver";
import HowitWorks from "@/components/sections/HowitWorks";
import FAQ from "@/components/sections/FAQ";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Trouver />
      <HowitWorks />
      <FAQ />
      <MapSection />
      <Footer />
    </main>
  );
}
