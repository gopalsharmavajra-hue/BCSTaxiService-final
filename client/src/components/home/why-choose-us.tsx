import { motion } from "framer-motion";
import { Clock, Shield, DollarSign, UserCheck, Car, MapPin } from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "On-Time Pickup",
    desc: "We value your time. Our drivers ensure timely pickups and drops for every trip."
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    desc: "GPS tracked vehicles and verified drivers to ensure complete safety during your journey."
  },
  {
    icon: DollarSign,
    title: "Affordable Rates",
    desc: "Transparent pricing with no hidden charges. Get the best value for your money."
  },
  {
    icon: UserCheck,
    title: "Expert Drivers",
    desc: "Professional, polite, and experienced drivers who know the best routes."
  },
  {
    icon: Car,
    title: "Clean Cars",
    desc: "Well-maintained, sanitized, and comfortable vehicles for a pleasant ride."
  },
  {
    icon: MapPin,
    title: "Wide Coverage",
    desc: "Serving all major cities and tourist destinations across Maharashtra."
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">Our Promise</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary mt-2 mb-4">Why Choose BCS Services?</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">We don't just provide a car; we provide an experience. Here is why thousands of customers trust us.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 group border border-gray-100"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <feature.icon className="w-7 h-7 text-primary group-hover:text-secondary transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
