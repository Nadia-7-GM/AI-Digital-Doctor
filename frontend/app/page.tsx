import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/common/Hero";
import Statistics from "@/components/common/Statistics";
import Services from "@/components/common/Services";
import Features from "@/components/common/Features";
import HowItWorks from "@/components/common/HowItWorks";
import Testimonials from "@/components/common/Testimonials";
import Technology from "@/components/common/Technology";
import FAQ from "@/components/common/FAQ";
import CTA from "@/components/common/CTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Statistics />
      <Services />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Technology />
      <FAQ />
      <CTA />
      <Footer />
    </>
  );
}