import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import FeaturedApps from "@/components/FeaturedApps";
import Process from "@/components/Process";
import TechStack from "@/components/TechStack";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StatsBand from "@/components/StatsBand";
import Testimonials from "@/components/Testimonials";
import CareerTimeline from "@/components/CareerTimeline";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <StatsBand />
      <FeaturedApps />
      <Process />
      <TechStack />
      <About />
      <Testimonials />
      <CareerTimeline />
      <Contact />
      <Footer />
    </main>
  );
}
