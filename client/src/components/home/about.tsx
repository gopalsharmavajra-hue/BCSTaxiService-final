import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { Link } from "wouter";

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-full -z-10" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-secondary/10 rounded-full -z-10" />
              <img
                src="https://i.pinimg.com/736x/a6/76/13/a67613ea4d2b0c96823568dcd1241b21.jpg"
                alt="About BCS Services"
                loading="lazy"
                className="rounded-2xl shadow-2xl w-full object-contain h-[500px]"
              />
              <div className="absolute bottom-8 right-8 bg-white p-6 rounded-xl shadow-lg max-w-xs hidden md:block">
                <p className="text-4xl font-bold text-primary mb-1">10+</p>
                <p className="text-gray-600 text-sm font-medium">
                  Years of Excellence in Taxi Service
                </p>
              </div>
            </motion.div>
          </div>

          <div className="lg:w-1/2">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary font-bold uppercase tracking-widest text-sm"
            >
              About Us
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-heading font-bold text-secondary mt-2 mb-6"
            >
              We Are The Best Choice For Your <br />{" "}
              <span className="text-primary">Travel Needs</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-500 text-lg mb-6 leading-relaxed"
            >
              BCS Services is a premier taxi service provider based in Nashik,
              committed to offering safe, reliable, and affordable
              transportation solutions across Maharashtra. Whether you need an
              airport transfer, an outstation trip, or a local rental, we have
              the perfect vehicle for you.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8"
            >
              {[
                "On-time pickup guarantee",
                "Clean & comfortable cars",
                "Trained & polite drivers",
                "Affordable fixed prices",
                "24×7 availability",
                "No hidden charges",
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <Link href="/about">
                <Button className="bg-secondary text-white hover:bg-secondary/90 font-bold h-12 px-8">
                  Learn More
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
