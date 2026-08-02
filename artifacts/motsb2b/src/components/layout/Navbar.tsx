import { Link, useLocation } from "wouter";
import { ConsultationModal } from "@/components/ui/consultation-modal";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { href: "/services", label: "Services" },
    { href: "/industries", label: "Industries" },
    { href: "/projects", label: "Projects" },
    { href: "/about", label: "About" },
    { href: "/insights", label: "Insights" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-navy text-white text-xs py-2 px-4 text-center font-medium tracking-wide">
        MOTS B2B is powered by MOTM Technologies — supporting B2B companies with market research, outreach, sales execution and digital visibility.
      </div>
      
      <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md border-b shadow-sm" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center h-12">
              <Link href="/" className="block h-12 hover:opacity-80 transition-opacity" aria-label="MOTSB2B Home">
                <img
                  src="/logo.png"
                  alt="MOTSB2B"
                  className="h-full w-auto object-contain"
                  style={{ maxHeight: "48px" }}
                />
              </Link>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href} 
                  className={`text-sm font-semibold tracking-wide uppercase transition-colors hover:text-primary ${location === link.href ? "text-primary" : "text-dark-text/80"}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:flex items-center">
              <ConsultationModal>
                <Button variant="default" size="sm" className="font-semibold shadow-sm hover-elevate">
                  Get a B2B Pipeline Plan
                </Button>
              </ConsultationModal>
            </div>

            {/* Mobile menu button */}
            <div className="flex md:hidden items-center">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-navy hover:text-primary p-2"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b overflow-hidden absolute w-full z-40"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 shadow-lg">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-3 py-3 rounded-md text-base font-semibold uppercase tracking-wide ${location === link.href ? "bg-accent/50 text-primary" : "text-navy hover:bg-gray-50 hover:text-primary"}`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 pb-2 px-3">
                <ConsultationModal>
                  <Button className="w-full">Get a B2B Pipeline Plan</Button>
                </ConsultationModal>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
