
import AboutSection from "@/components/home/AboutSection";

import HeroSection from "@/components/home/HeroSection";
import HowWeWork from "@/components/home/HowWeWork";
import OurServices from "@/components/home/OurServices";
import Header from "@/components/layout/Header";

export default function Home() {
  return (
    <>

      <HeroSection />
      <OurServices />
      <AboutSection />
      <HowWeWork />

    </>
  );
}