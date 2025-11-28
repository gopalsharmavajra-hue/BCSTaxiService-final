import { motion } from "framer-motion";
import { BookingForm } from "./booking-form";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import heroBg from "@assets/generated_images/professional_yellow_and_black_taxi_on_a_modern_highway_at_sunrise.png";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[85vh] flex flex-col justify-start lg:justify-center pb-10">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 h-[70vh] lg:h-full">
        <img 
          src={heroBg} 
          alt="BCS Services Hero" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-secondary/60 bg-gradient-to-t from-secondary via-secondary/40 to-transparent" />
      </div>

      <div className="container mx-auto px-4 pt-32 pb-8 relative z-10 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block bg-primary text-secondary px-4 py-1 rounded-full font-bold text-sm mb-6 shadow-lg shadow-primary/20"
          >
            #1 Trusted Taxi Service in Maharashtra
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6 drop-shadow-lg"
          >
            Welcome to BCS Services <br />
            <span className="text-primary">Your Trusted Travel Partner</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-gray-100 mb-8 max-w-2xl mx-auto font-light"
          >
            Safe • Reliable • Affordable Cab Service – 24×7 Available
            <br />
            <span className="text-sm opacity-80 mt-2 block">Serving Nashik, Mumbai, Pune, Shirdi & Trimbakeshwar</span>
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4 justify-center mb-8 lg:mb-12"
          >
            <Button size="lg" className="bg-primary text-secondary hover:bg-primary/90 font-bold text-lg h-14 px-8 rounded-full shadow-lg shadow-primary/20">
              Book a Taxi
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white hover:text-secondary font-bold text-lg h-14 px-8 rounded-full">
              <Phone className="w-5 h-5 mr-2" /> Call Now
            </Button>
          </motion.div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 relative z-20">
        <BookingForm />
      </div>
    </section>
  );
}
