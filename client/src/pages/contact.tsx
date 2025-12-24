import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Contact as ContactComponent } from "@/components/home/contact";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Header />
      <main className="pt-24">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-center mb-8">
            Contact Us
          </h1>
          <p className="text-lg text-center text-muted-foreground max-w-2xl mx-auto mb-16">
            Have questions or need assistance? We are here to help you 24/7.
          </p>
        </div>
        <ContactComponent />
      </main>
      <Footer />
    </div>
  );
}
