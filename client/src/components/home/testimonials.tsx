import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Traveler from Mumbai",
    text: "Excellent service! The driver was very polite and the car was spotless. We traveled from Mumbai to Shirdi and the journey was extremely comfortable. Highly recommended!",
    rating: 5
  },
  {
    name: "Priya Patel",
    role: "Regular Commuter",
    text: "I use BCS Services for my weekly trips to Pune. They are always on time and the pricing is very transparent. Best cab service in Nashik hands down.",
    rating: 5
  },
  {
    name: "Amit Deshmukh",
    role: "Family Tour",
    text: "Booked a 2-day package for Trimbakeshwar and Nashik sightseeing. The driver acted as a guide too! Great experience for my family.",
    rating: 4
  },
  {
    name: "Sneha Gupta",
    role: "Airport Transfer",
    text: "My flight was at 3 AM and I was worried about the cab. BCS driver was there 15 mins early. Very professional and safe driving.",
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section className="py-20 bg-secondary text-white relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 mb-4">What Our Customers Say</h2>
        </div>

        <div className="max-w-5xl mx-auto">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((t, idx) => (
                <CarouselItem key={idx} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl h-full flex flex-col"
                  >
                    <div className="mb-6 text-primary">
                      <Quote className="w-10 h-10 opacity-50" />
                    </div>
                    <p className="text-gray-300 mb-6 flex-grow italic leading-relaxed">"{t.text}"</p>
                    
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < t.rating ? "text-primary fill-primary" : "text-gray-600"}`} 
                        />
                      ))}
                    </div>
                    
                    <div>
                      <h4 className="font-bold text-white">{t.name}</h4>
                      <span className="text-xs text-gray-400 uppercase tracking-wider">{t.role}</span>
                    </div>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden md:block">
              <CarouselPrevious className="bg-white/10 border-none text-white hover:bg-primary hover:text-secondary" />
              <CarouselNext className="bg-white/10 border-none text-white hover:bg-primary hover:text-secondary" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
