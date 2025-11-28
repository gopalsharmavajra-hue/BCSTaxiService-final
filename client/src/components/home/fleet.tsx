import { motion } from "framer-motion";
import { Users, Briefcase, Fuel } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import sedanImg from "@assets/generated_images/white_sedan_taxi_studio_shot.png";
import suvImg from "@assets/generated_images/white_suv_innova_taxi_studio_shot.png";
import ertigaImg from "@assets/generated_images/white_ertiga_taxi_studio_shot.png";
import premiumImg from "@assets/generated_images/premium_luxury_black_car_studio_shot.png";

const fleet = [
  {
    id: "sedan",
    name: "Comfort Sedan",
    cars: "Swift Dzire, Etios, or Similar",
    price: "₹10",
    minFare: "₹250",
    passengers: 4,
    luggage: 2,
    fuel: "CNG/Petrol",
    image: sedanImg
  },
  {
    id: "suv",
    name: "Spacious SUV",
    cars: "Innova, Xylo, or Similar",
    price: "₹14",
    minFare: "₹400",
    passengers: 6,
    luggage: 4,
    fuel: "Diesel",
    image: suvImg
  },
  {
    id: "ertiga",
    name: "Family MUV",
    cars: "Maruti Ertiga",
    price: "₹12",
    minFare: "₹350",
    passengers: 6,
    luggage: 3,
    fuel: "CNG/Petrol",
    image: ertigaImg
  },
  {
    id: "premium",
    name: "Premium Class",
    cars: "Innova Crysta, Fortuner",
    price: "₹18",
    minFare: "₹500",
    passengers: 7,
    luggage: 5,
    fuel: "Diesel",
    image: premiumImg
  }
];

export function Fleet() {
  return (
    <section id="fleet" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">Our Fleet</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary mt-2 mb-4">Choose Your Ride</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">We have a wide range of well-maintained cars to suit your travel needs and budget.</p>
        </div>

        <Tabs defaultValue="sedan" className="w-full max-w-5xl mx-auto">
          <div className="flex justify-center mb-8 overflow-x-auto pb-2">
            <TabsList className="bg-gray-100 p-1 h-auto">
              {fleet.map((car) => (
                <TabsTrigger 
                  key={car.id} 
                  value={car.id}
                  className="px-6 py-2 rounded-md data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm font-bold transition-all"
                >
                  {car.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {fleet.map((car) => (
            <TabsContent key={car.id} value={car.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="border-none shadow-xl overflow-hidden bg-gray-50">
                  <div className="flex flex-col lg:flex-row items-center">
                    <div className="lg:w-3/5 p-8 flex items-center justify-center bg-white">
                      <img 
                        src={car.image} 
                        alt={car.name} 
                        loading="lazy"
                        className="max-w-full h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="lg:w-2/5 p-8 bg-secondary text-white h-full flex flex-col justify-center">
                      <h3 className="text-3xl font-bold mb-2">{car.name}</h3>
                      <p className="text-blue-200 mb-6">{car.cars}</p>
                      
                      <div className="grid grid-cols-2 gap-6 mb-8">
                        <div className="bg-white/10 p-3 rounded-lg">
                          <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Rate/Km</p>
                          <p className="text-2xl font-bold text-primary">{car.price}</p>
                        </div>
                        <div className="bg-white/10 p-3 rounded-lg">
                          <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Min Fare</p>
                          <p className="text-xl font-bold text-white">{car.minFare}</p>
                        </div>
                      </div>

                      <div className="space-y-3 mb-8">
                        <div className="flex items-center gap-3">
                          <Users className="w-5 h-5 text-primary" />
                          <span className="text-gray-300">{car.passengers} Passengers</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Briefcase className="w-5 h-5 text-primary" />
                          <span className="text-gray-300">{car.luggage} Bags Luggage</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Fuel className="w-5 h-5 text-primary" />
                          <span className="text-gray-300">{car.fuel}</span>
                        </div>
                      </div>

                      <Button className="w-full bg-primary text-secondary font-bold hover:bg-white text-lg h-12">
                        Book {car.name} Now
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
