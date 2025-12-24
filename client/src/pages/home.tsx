import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/home/hero";
import { About } from "@/components/home/about";
import { SmartPackages } from "@/components/home/smart-packages";
import { AirportServices } from "@/components/home/airport-services";
import { TopRoutes } from "@/components/home/top-routes";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { Testimonials } from "@/components/home/testimonials";
import { Fleet } from "@/components/home/fleet";
import { BlogSection } from "@/components/home/blog-section";
// import { AppDownload } from "@/components/home/app-download";
import { Contact } from "@/components/home/contact";
import { FloatingWhatsApp } from "@/components/ui/floating-whatsapp";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden">
      <Header />

      <main>
        <Hero />
        <About />
        <SmartPackages />
        <AirportServices />
        <TopRoutes />
        <WhyChooseUs />
        <Testimonials />
        <Fleet />
        <BlogSection />
        {/* <AppDownload /> */}
        <Contact />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
