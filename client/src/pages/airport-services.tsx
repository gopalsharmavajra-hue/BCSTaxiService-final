import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AirportServices as AirportServicesComponent } from "@/components/home/airport-services";

export default function AirportServicesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Header />
      <main className="pt-24">
         <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-center mb-8">Airport Services</h1>
          <p className="text-lg text-center text-muted-foreground max-w-2xl mx-auto mb-16">
            Reliable and punctual airport transfers to ensure you never miss a flight.
          </p>
        </div>
        <AirportServicesComponent />
      </main>
      <Footer />
    </div>
  );
}
