import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Logo from "./Logo";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Service", path: "/services" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-black/90 backdrop-blur-md py-6" : "bg-transparent py-12"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Navigation Links - Left */}
        <div className="hidden md:flex gap-8 flex-1 justify-end">
          {navLinks.slice(0, 2).map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`uppercase tracking-[0.2em] text-[15px] font-medium transition-colors hover:text-gold ${
                location.pathname === link.path ? "text-gold" : "text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Logo */}
        <Link to="/" className="mx-12">
          <Logo size={isScrolled ? "sm" : "md"} className="transition-all duration-500" />
        </Link>

        {/* Navigation Links - Right */}
        <div className="hidden md:flex gap-8 flex-1 justify-start">
          {navLinks.slice(2).map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`uppercase tracking-[0.2em] text-[15px] font-medium transition-colors hover:text-gold ${
                location.pathname === link.path ? "text-gold" : "text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Placeholder for symmetry on mobile */}
        <div className="md:hidden w-6"></div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black py-8 flex flex-col items-center gap-6 md:hidden border-b border-white/10"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`uppercase tracking-[0.2em] text-xs font-medium ${
                  location.pathname === link.path ? "text-gold" : "text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
