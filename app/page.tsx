import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import BrandValue from "@/components/BrandValue";
import Process from "@/components/Process";
import Markets from "@/components/Markets";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Products />
      <BrandValue />
      <Process />
      <Markets />
      <FAQ />
      <CTA />
      <Footer />
      <MobileCTA />
    </main>
  );
}
