import { Button } from "@/components/ui/button";
import { Plane, Clock, CheckCircle, Phone } from "lucide-react";
import { motion } from "framer-motion";

export function AirportServices() {
  return (
    <section id="airport" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-secondary z-0" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 z-0" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="lg:w-1/2 text-white">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-primary text-secondary px-3 py-1 rounded font-bold text-xs uppercase tracking-wider inline-block mb-4"
            >
              Premium Service
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6"
            >
              Airport Pickup & <br />{" "}
              <span className="text-primary">Drop Services</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-blue-100 text-lg mb-8 leading-relaxed"
            >
              Never miss a flight with our reliable airport transfer service. We
              cover Mumbai (CSIA) and Pune (PNQ) airports with guaranteed
              on-time service.
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {[
                {
                  icon: Plane,
                  title: "Mumbai & Pune Airports",
                  desc: "Direct connectivity",
                },
                {
                  icon: Clock,
                  title: "On-Time Guarantee",
                  desc: "Zero delays",
                },
                {
                  icon: CheckCircle,
                  title: "Fixed Rates",
                  desc: "No hidden charges",
                },
                {
                  icon: Phone,
                  title: "24x7 Support",
                  desc: "Always available",
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + idx * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="bg-white/10 p-3 rounded-lg text-primary">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{item.title}</h4>
                    <p className="text-sm text-blue-200">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="bg-primary text-secondary hover:bg-white hover:text-secondary font-bold border-2 border-transparent hover:border-white transition-all"
              >
                <a
                  href="https://wa.me/918975900092?text=Hello%20I%20want%20to%20book%20an%20airport%20taxi"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book Airport Taxi
                </a>
              </Button>

              {/* <Button size="lg" variant="outline" className="bg-transparent border-white/30 text-white hover:bg-white/10 hover:text-white hover:border-white font-bold">
                View Rates
              </Button> */}
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative z-10 bg-white p-2 rounded-2xl shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500"
            >
              <img
                src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Airport Terminal"
                loading="lazy"
                className="rounded-xl w-full"
              />
            </motion.div>
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-primary rounded-full flex items-center justify-center z-20 shadow-lg animate-bounce hidden md:flex">
              <Plane className="w-10 h-10 text-secondary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
