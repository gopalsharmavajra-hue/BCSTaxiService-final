import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import logoImg from "@assets/BCS_logo_navi_blue_(2)_1766577120044.png";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Smart Packages", href: "/packages" },
  { label: "Airport Services", href: "/airport-services" },
  { label: "Routes", href: "/routes" },
  // { label: "Cars", href: "/cars" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 text-black backdrop-blur-sm shadow-md py-3"
          : "bg-white/95 text-black backdrop-blur-sm py-3"
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <Link
            href="/"
            className="flex items-center gap-2"
          >
            <img src={logoImg} alt="BCS Services Logo" className="h-12 w-auto" />
            <div className={`flex flex-col ${isScrolled ? "text-secondary" : "text-white"}`}>
                <span className={`text-xl font-bold font-heading tracking-tight leading-none ${isScrolled ? "text-secondary" : "text-white drop-shadow-md"}`}>BCS</span>
                <span className={`text-sm font-medium tracking-wide leading-none ${isScrolled ? "text-secondary" : "text-white drop-shadow-md"}`}>Services</span>
            </div>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-md font-medium transition-colors hover:text-primary ${
                isScrolled ? "text-black" : "text-black hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <Button
            variant="default"
            size="sm"
            className="gap-2 bg-primary text-secondary hover:bg-primary/90 font-bold"
            onClick={() => window.open("tel:+911234567890")}
          >
            <Phone className="w-4 h-4" /> Call Now
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="lg:hidden flex items-center gap-2">
          <Button
            size="icon"
            variant="ghost"
            className={`lg:hidden ${isScrolled ? "text-secondary" : "text-white"}`}
            onClick={() => window.open("tel:+911234567890")}
          >
            <Phone className="w-5 h-5" />
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={isScrolled ? "text-secondary" : "text-white"}
              >
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-6 mt-10">
                <nav className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="text-lg font-medium text-left hover:text-primary transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <div className="flex flex-col gap-3 mt-4">
                  <Button className="w-full gap-2 bg-primary text-secondary font-bold">
                    <Phone className="w-4 h-4 text-md" /> Call Now
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full gap-2 border-primary text-primary hover:bg-primary hover:text-secondary"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
