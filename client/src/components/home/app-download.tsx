import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Apple, Play } from "lucide-react"; // Using icons as proxies for store icons
import appMockup from "@assets/generated_images/mobile_app_mockup_for_taxi_booking.png";

export function AppDownload() {
  return (
    <section className="py-20 relative overflow-hidden bg-gradient-to-br from-secondary to-black text-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="lg:w-1/2 order-2 lg:order-1">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block"
            >
              Coming Soon
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-heading font-bold mb-6"
            >
              Book Faster with the <br />
              <span className="text-primary">BCS Mobile App</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-300 text-lg mb-8 max-w-md"
            >
              Experience seamless booking, live tracking, and exclusive app-only offers. Download the BCS App today!
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-4"
            >
              <Button size="lg" className="bg-black border border-gray-700 hover:bg-gray-900 hover:border-gray-500 text-white h-14 px-6 rounded-xl flex items-center gap-3">
                <div className="bg-white/10 p-1 rounded-full">
                  <Play className="w-5 h-5 fill-current" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] uppercase font-medium text-gray-400">Get it on</div>
                  <div className="text-sm font-bold leading-none">Google Play</div>
                </div>
              </Button>
              
              <Button size="lg" className="bg-black border border-gray-700 hover:bg-gray-900 hover:border-gray-500 text-white h-14 px-6 rounded-xl flex items-center gap-3">
                <div className="bg-white/10 p-1 rounded-full">
                  <Apple className="w-5 h-5 fill-current" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] uppercase font-medium text-gray-400">Download on the</div>
                  <div className="text-sm font-bold leading-none">App Store</div>
                </div>
              </Button>
            </motion.div>
          </div>
          
          <div className="lg:w-1/2 order-1 lg:order-2 flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 100, rotate: -10 }}
              whileInView={{ opacity: 1, y: 0, rotate: -5 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10 w-64 md:w-80"
            >
              <img 
                src={appMockup} 
                alt="BCS App Mockup" 
                loading="lazy"
                className="w-full h-auto drop-shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
