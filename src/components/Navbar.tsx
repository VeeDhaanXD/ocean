import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Anchor } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-primary/80 backdrop-blur-lg shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => scrollToSection("hero")}
          >
            <Anchor className="h-8 w-8 text-accent" />
            <span className="font-playfair text-2xl font-bold text-primary-foreground">
              Oceanic Charters
            </span>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {["explore", "packages", "gallery", "booking"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="font-poppins text-sm font-medium text-primary-foreground/90 hover:text-accent transition-colors capitalize"
              >
                {item}
              </button>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection("booking")}
            className="bg-accent text-accent-foreground px-6 py-2 rounded-full font-poppins font-medium hover:shadow-[var(--shadow-gold)] transition-shadow"
          >
            Book Now
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
