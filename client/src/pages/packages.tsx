import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SmartPackages as SmartPackagesComponent } from "@/components/home/smart-packages";

export default function PackagesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Header />
      <main className="pt-24">
         <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-center mb-8">Smart Packages</h1>
          <p className="text-lg text-center text-muted-foreground max-w-2xl mx-auto mb-16">
            Choose from our curated packages designed for your convenience and budget.
          </p>
        </div>
        <SmartPackagesComponent />
      </main>
      <Footer />
    </div>
  );
}
