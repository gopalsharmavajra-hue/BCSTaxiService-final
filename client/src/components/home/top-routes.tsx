import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

import mumbaiImg from "@assets/generated_images/mumbai_bandra_worli_sea_link.png";
import nashikImg from "@assets/generated_images/nashik_vineyards_landscape.png";
import shirdiImg from "@assets/generated_images/shirdi_sai_baba_temple_exterior.png";
import trimImg from "@assets/generated_images/trimbakeshwar_temple_exterior.png";

const routes = [
  { from: "Nashik", to: "Mumbai", img: mumbaiImg },
  { from: "Nashik", to: "Pune", img: nashikImg },
  { from: "Nashik", to: "Shirdi", img: shirdiImg },
  { from: "Nashik", to: "Trimbakeshwar", img: trimImg },
];

export function TopRoutes() {
  return (
    <section id="routes" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="text-left">
            <span className="text-primary font-bold uppercase tracking-widest text-sm">
              Destinations
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary mt-2">
              Popular Routes
            </h2>
          </div>
          <Button
            variant="link"
            className="text-secondary font-bold mt-4 md:mt-0 hover:text-primary"
          >
            View All Routes <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {routes.map((route, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all"
            >
              <div className="absolute inset-0">
                <img
                  src={route.img}
                  alt={`${route.from} to ${route.to}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-secondary/40 group-hover:bg-secondary/30 transition-colors" />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent opacity-90" />
              </div>

              <div className="absolute bottom-0 left-0 p-6 w-full">
                <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider mb-2">
                  <MapPin className="w-3 h-3" /> Popular Route
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">
                  {route.to}
                </h3>
                <p className="text-gray-300 text-sm flex items-center gap-2 group-hover:text-white transition-colors">
                  From {route.from} <ArrowRight className="w-3 h-3" />
                </p>
                <div className="mt-4 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <Button
                    asChild
                    size="sm"
                    className="w-full bg-primary text-secondary font-bold hover:bg-white"
                  >
                    <a
                      href="https://wa.me/918975900092?text=Hello%20I%20want%20to%20book%20now"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Book Now
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
