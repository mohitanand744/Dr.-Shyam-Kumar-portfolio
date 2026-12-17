import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import Services from "@/components/Services";
import Treatments from "@/components/Treatments";
import About from "@/components/About";
import Doctors from "@/components/Doctors";
import Facilities from "@/components/Facilities";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CallToAction from "@/components/CallToAction";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Highlights />
      <Services />
      <Treatments />
      <About />
      <Doctors />
      <Facilities />
      <Testimonials />
      <CallToAction />
      <FAQ />
      <Contact />
    </>
  );
}
