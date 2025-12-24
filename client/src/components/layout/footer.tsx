import {
  Facebook,
  Instagram,
  Twitter,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { Link } from "wouter";
import logoImg from "@assets/BCS_logo_navi_blue_(2)_1766577120044.png";

export function Footer() {
  return (
    <footer className="bg-secondary text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img
                src={logoImg}
                alt="BCS Services Logo"
                className="h-16 w-auto bg-white p-0.5"
              />
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Your trusted taxi partner in Maharashtra. We provide safe,
              reliable, and affordable cab services for outstation, local
              rental, and airport transfers.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/bcsbudgetcabsservices/"
                className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-secondary transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/bcs_budgetcabsservices/"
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
                <Link
                  href="/"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/packages"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Smart Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/cars"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Car Fleet
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Contact Us
                </Link>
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
                <Link
                  href="/routes"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Nashik to Mumbai
                </Link>
              </li>
              <li>
                <Link
                  href="/routes"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Nashik to Pune
                </Link>
              </li>
              <li>
                <Link
                  href="/routes"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Nashik to Shirdi
                </Link>
              </li>
              <li>
                <Link
                  href="/routes"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Mumbai to Trimbakeshwar
                </Link>
              </li>
              <li>
                <Link
                  href="/routes"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Nashik to Trimbakeshwar
                </Link>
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
                  R-2, 'D'wing, 16, PLOT NO 175, near POONAM NAGAR, MAZAS VILG,
                  Andheri East, Mumbai, Maharashtra 400093
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a
                  href="tel:+918975900092

                 "
                  className="text-gray-300 hover:text-primary text-sm"
                >
                  +918975900092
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
          <p>Made with ❤️ By UDM Techno</p>
        </div>
      </div>
    </footer>
  );
}
