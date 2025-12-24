import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Fleet as FleetComponent } from "@/components/home/fleet";

export default function CarsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Header />
      <main className="pt-24">
         <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-center mb-8">Our Fleet</h1>
          <p className="text-lg text-center text-muted-foreground max-w-2xl mx-auto mb-16">
            Choose from a wide range of well-maintained vehicles for your comfort.
          </p>
        </div>
        <FleetComponent />
      </main>
      <Footer />
    </div>
  );
}
