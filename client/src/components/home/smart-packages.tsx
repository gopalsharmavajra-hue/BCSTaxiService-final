import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Check } from "lucide-react";

import mumbaiImg from "@assets/generated_images/mumbai_bandra_worli_sea_link.png";
import nashikImg from "@assets/generated_images/nashik_vineyards_landscape.png";
import shirdiImg from "@assets/generated_images/shirdi_sai_baba_temple_exterior.png";
import trimImg from "@assets/generated_images/trimbakeshwar_temple_exterior.png";

const packages = [
  {
    title: "Nashik → Mumbai",
    desc: "Drop or Round Trip",
    price: "₹2,499",
    image: mumbaiImg,
    features: ["Toll included", "AC Sedan", "Doorstep Pickup"],
  },
  {
    title: "Nashik → Pune",
    desc: "Express Highway Route",
    price: "₹2,799",
    image: nashikImg, // Using Nashik img as placeholder for Pune route start
    features: ["Fastest Route", "AC Sedan", "Music System"],
  },
  {
    title: "Shirdi Darshan",
    desc: "Same Day Return",
    price: "₹1,999",
    image: shirdiImg,
    features: ["Temple Drop", "Waiting Included", "Family Car"],
  },
  {
    title: "Trimbakeshwar Trip",
    desc: "Spiritual Journey",
    price: "₹1,499",
    image: trimImg,
    features: ["Pooja Assistance", "River Ghat Visit", "Comfortable Ride"],
  },
  {
    title: "Mumbai → Trimbakeshwar",
    desc: "Long Distance Special",
    price: "₹3,999",
    image: mumbaiImg,
    features: ["Refreshment Halt", "Expert Driver", "Premium Sedan"],
  },
  {
    title: "2-Day Special Tour",
    desc: "Nashik + Shirdi + Trimbak",
    price: "₹6,499",
    image: nashikImg,
    features: ["Complete Tour", "Hotel Assistance", "Flexible Stops"],
  },
];

export function SmartPackages() {
  return (
    <section id="packages" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">
            Popular Choices
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary mt-2 mb-4">
            Smart Travel Packages
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Choose from our most popular travel packages designed for your
            comfort and budget.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow border-none shadow-md h-full flex flex-col group">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* <div className="absolute top-4 right-4 bg-primary text-secondary font-bold px-3 py-1 rounded-full text-sm shadow-md">
                    Starts {pkg.price}
                  </div> */}
                </div>
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-secondary group-hover:text-primary transition-colors">
                    {pkg.title}
                  </CardTitle>
                  <CardDescription>{pkg.desc}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <ul className="space-y-2">
                    {pkg.features.map((feat, i) => (
                      <li
                        key={i}
                        className="flex items-center text-sm text-gray-600"
                      >
                        <Check className="w-4 h-4 text-green-500 mr-2" /> {feat}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    type="button"
                    className="w-full bg-secondary text-white hover:bg-secondary/90 font-bold"
                    onClick={() =>
                      window.open(
                        "https://wa.me/918975900092?text=Hello%20I%20would%20like%20to%20book%20Cab",
                        "_blank",
                      )
                    }
                  >
                    Book This Package
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
