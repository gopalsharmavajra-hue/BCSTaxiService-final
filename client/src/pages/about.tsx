import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { About as AboutComponent } from "@/components/home/about";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { Testimonials } from "@/components/home/testimonials";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Header />
      <main className="pt-24">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-center mb-8">About Us</h1>
          <p className="text-lg text-center text-muted-foreground max-w-2xl mx-auto mb-16">
            Dedicated to providing the best travel experience with safety, comfort, and reliability.
          </p>
        </div>
        <AboutComponent />
        <WhyChooseUs />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
