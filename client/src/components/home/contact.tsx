// import { motion } from "framer-motion";
// import { Mail, MapPin, Phone, Clock } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Card, CardContent } from "@/components/ui/card";

// export function Contact() {
//   return (
//     <section id="contact" className="py-20 bg-gray-50">
//       <div className="container mx-auto px-4">
//         <div className="text-center mb-12">
//           <span className="text-primary font-bold uppercase tracking-widest text-sm">
//             Get in Touch
//           </span>
//           <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary mt-2 mb-4">
//             Contact Us
//           </h2>
//           <p className="text-gray-500 max-w-2xl mx-auto">
//             Have questions? Need a custom package? Reach out to us anytime.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
//           {/* Contact Info */}
//           <div className="space-y-8">
//             <motion.div
//               initial={{ opacity: 0, x: -20 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               className="flex items-start gap-6"
//             >
//               <div className="bg-primary p-4 rounded-full shadow-lg shadow-primary/20">
//                 <MapPin className="w-6 h-6 text-secondary" />
//               </div>
//               <div>
//                 <h3 className="text-xl font-bold text-secondary mb-2">
//                   Our Office
//                 </h3>
//                 <p className="text-gray-600 leading-relaxed">
//                   Shop No 1, BCS Tower, <br />
//                   Near CBS Bus Stand, <br />
//                   Nashik, Maharashtra - 422001
//                 </p>
//               </div>
//             </motion.div>

//             <motion.div
//               initial={{ opacity: 0, x: -20 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: 0.1 }}
//               className="flex items-start gap-6"
//             >
//               <div className="bg-primary p-4 rounded-full shadow-lg shadow-primary/20">
//                 <Phone className="w-6 h-6 text-secondary" />
//               </div>
//               <div>
//                 <h3 className="text-xl font-bold text-secondary mb-2">
//                   Phone & WhatsApp
//                 </h3>
//                 <p className="text-gray-600 mb-1"> +918975900092</p>
//                 <p className="text-gray-500 text-sm">
//                   Mon-Sun: 24 Hours Available
//                 </p>
//               </div>
//             </motion.div>

//             <motion.div
//               initial={{ opacity: 0, x: -20 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: 0.2 }}
//               className="flex items-start gap-6"
//             >
//               <div className="bg-primary p-4 rounded-full shadow-lg shadow-primary/20">
//                 <Mail className="w-6 h-6 text-secondary" />
//               </div>
//               <div>
//                 <h3 className="text-xl font-bold text-secondary mb-2">
//                   Email Us
//                 </h3>
//                 <p className="text-gray-600">
//                   bcsbudgetcabsservices2@gmail.com
//                 </p>
//               </div>
//             </motion.div>
//           </div>

//           {/* Contact Form */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.3 }}
//           >
//             <Card className="border-none shadow-xl">
//               <CardContent className="p-8">
//                 <h3 className="text-2xl font-bold text-secondary mb-6">
//                   Send a Message
//                 </h3>
//                 <form className="space-y-4">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <div className="space-y-2">
//                       <label
//                         htmlFor="name"
//                         className="text-sm font-medium text-gray-700"
//                       >
//                         Name
//                       </label>
//                       <Input
//                         id="name"
//                         placeholder="Your Name"
//                         className="bg-gray-50"
//                       />
//                     </div>
//                     <div className="space-y-2">
//                       <label
//                         htmlFor="phone"
//                         className="text-sm font-medium text-gray-700"
//                       >
//                         Phone
//                       </label>
//                       <Input
//                         id="phone"
//                         placeholder="Your Number"
//                         className="bg-gray-50"
//                       />
//                     </div>
//                   </div>
//                   <div className="space-y-2">
//                     <label
//                       htmlFor="email"
//                       className="text-sm font-medium text-gray-700"
//                     >
//                       Email
//                     </label>
//                     <Input
//                       id="email"
//                       type="email"
//                       placeholder="Your Email"
//                       className="bg-gray-50"
//                     />
//                   </div>
//                   <div className="space-y-2">
//                     <label
//                       htmlFor="message"
//                       className="text-sm font-medium text-gray-700"
//                     >
//                       Message
//                     </label>
//                     <Textarea
//                       id="message"
//                       placeholder="How can we help you?"
//                       className="bg-gray-50 min-h-[120px]"
//                     />
//                   </div>
//                   <Button
//                     type="button"
//                     className="w-full bg-secondary text-white font-bold hover:bg-secondary/90 h-12"
//                     onClick={() => {
//                       const finalMessage = `Name: ${name}\nPhone: ${phone}\nMessage: ${message}`;

//                       window.open(
//                         `https://wa.me/918975900092?text=${encodeURIComponent(finalMessage)}`,
//                         "_blank",
//                       );
//                     }}
//                   >
//                     Send Message
//                   </Button>
//                 </form>
//               </CardContent>
//             </Card>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";

export function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleWhatsApp = () => {
    const finalMessage = `I Want to Book a Cab
Name: ${name}
Phone: ${phone}
Email: ${email}
Message: ${message}
    `;

    window.open(
      `https://wa.me/918975900092?text=${encodeURIComponent(finalMessage)}`,
      "_blank",
    );
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">
            Get in Touch
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary mt-2 mb-4">
            Contact Us
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Have questions? Need a custom package? Reach out to us anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="bg-primary p-4 rounded-full">
                <MapPin className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-secondary mb-2">
                  Our Office
                </h3>
                <p className="text-gray-600">
                  R-2, 'D'wing, 16, PLOT NO 175, near POONAM NAGAR, MAZAS VILG, Andheri East, Mumbai, Maharashtra 400093
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="bg-primary p-4 rounded-full">
                <Phone className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-secondary mb-2">
                  Phone & WhatsApp
                </h3>
                <p className="text-gray-600">+91 89759 00092</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="bg-primary p-4 rounded-full">
                <Mail className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-secondary mb-2">
                  Email Us
                </h3>
                <p className="text-gray-600">
                  bcsbudgetcabsservices2@gmail.com
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div>
            <Card className="border-none shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-secondary mb-6">
                  Send a Message
                </h3>

                <form className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    <Input
                      placeholder="Your Phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <Input
                    type="email"
                    placeholder="Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />

                  <Textarea
                    placeholder="How can we help you?"
                    className="min-h-[120px]"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />

                  <Button
                    type="button"
                    className="w-full bg-secondary text-white font-bold hover:bg-secondary/90 h-12"
                    onClick={handleWhatsApp}
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
