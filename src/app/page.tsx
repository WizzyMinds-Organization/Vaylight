import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import WhatWeDo from "@/components/WhatWeDo";
import HowItWorks from "@/components/HowItWorks";
import WhyVaylight from "@/components/WhyVaylight";
import Pricing from "@/components/Pricing";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Problem />
        <WhatWeDo />
        <HowItWorks />
        <WhyVaylight />
        <Pricing />
        <Work />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
