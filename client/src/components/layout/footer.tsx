import {
  Facebook,
  Instagram,
  Twitter,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-secondary text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="bg-primary text-secondary px-2 py-1 rounded-md text-xl font-bold">
                BCS
              </span>
              <span className="text-xl font-bold">Services</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Your trusted taxi partner in Maharashtra. We provide safe,
              reliable, and affordable cab services for outstation, local
              rental, and airport transfers.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-secondary transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-secondary transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              {/* <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-secondary transition-colors">
                <Twitter className="w-5 h-5" />
              </a> */}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-primary/30 pb-2 inline-block">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#home"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#packages"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Smart Packages
                </a>
              </li>
              <li>
                <a
                  href="#fleet"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Car Fleet
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Top Routes */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-primary/30 pb-2 inline-block">
              Top Routes
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#routes"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Nashik to Mumbai
                </a>
              </li>
              <li>
                <a
                  href="#routes"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Nashik to Pune
                </a>
              </li>
              <li>
                <a
                  href="#routes"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Nashik to Shirdi
                </a>
              </li>
              <li>
                <a
                  href="#routes"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Mumbai to Trimbakeshwar
                </a>
              </li>
              <li>
                <a
                  href="#routes"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Nashik to Trimbakeshwar
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-primary/30 pb-2 inline-block">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                <span className="text-gray-300 text-sm">
                  Shop No 1, BCS Tower, Near CBS, Nashik, Maharashtra - 422001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a
                  href="tel:+911234567890"
                  className="text-gray-300 hover:text-primary text-sm"
                >
                  +91 12345 67890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a
                  href="mailto:bcsbudgetcabsservices2@gmail.com"
                  className="text-gray-300 hover:text-primary text-sm"
                >
                  bcsbudgetcabsservices2@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-400 text-sm">
          <p>
            &copy; {new Date().getFullYear()} BCS Services. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
