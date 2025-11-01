import { motion } from "framer-motion";
import { Check, Sparkles, Crown, Diamond } from "lucide-react";
import { Card } from "@/components/ui/card";

const packages = [
  {
    name: "Silver",
    icon: Sparkles,
    price: "$599",
    duration: "2-hour cruise",
    features: [
      "Welcome champagne",
      "Professional crew",
      "Coastal sightseeing",
      "Light refreshments",
      "Music system",
    ],
    gradient: "from-slate-400 to-slate-600",
  },
  {
    name: "Gold",
    icon: Crown,
    price: "$1,299",
    duration: "5-hour private tour",
    features: [
      "Premium champagne",
      "Dedicated crew",
      "Custom route planning",
      "Gourmet lunch",
      "Water sports equipment",
      "Photography service",
    ],
    gradient: "from-amber-400 to-amber-600",
    featured: true,
  },
  {
    name: "Diamond",
    icon: Diamond,
    price: "$2,999",
    duration: "Full-day luxury trip",
    features: [
      "Luxury champagne & wine",
      "Private chef on board",
      "Fully customized itinerary",
      "Five-course dinner",
      "All water sports included",
      "Professional photographer",
      "Sunset cruise extension",
    ],
    gradient: "from-cyan-400 to-blue-600",
  },
];

const Packages = () => {
  const scrollToBooking = () => {
    const element = document.getElementById("booking");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="packages" className="py-24 bg-gradient-to-b from-background to-muted/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxwYXR0ZXJuIGlkPSJncmlkIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxwYXRoIGQ9Ik0gNDAgMCBMIDAgMCAwIDQwIiBmaWxsPSJub25lIiBzdHJva2U9ImJsYWNrIiBzdHJva2Utb3BhY2l0eT0iMC4wMyIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-5xl md:text-6xl font-bold text-foreground mb-4">
            Charter Packages
          </h2>
          <p className="font-poppins text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect voyage for your ocean adventure
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="h-full"
            >
              <Card
                className={`relative p-8 h-full flex flex-col ${
                  pkg.featured
                    ? "shadow-[var(--shadow-gold)] border-accent/50 scale-105"
                    : "shadow-[var(--shadow-luxury)] border-border/50"
                } transition-all duration-300 backdrop-blur-sm bg-card/90`}
              >
                {pkg.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-4 py-1 rounded-full font-poppins text-sm font-semibold">
                    Most Popular
                  </div>
                )}

                <div className={`bg-gradient-to-br ${pkg.gradient} p-4 rounded-full w-20 h-20 flex items-center justify-center mb-6`}>
                  <pkg.icon className="h-10 w-10 text-white" />
                </div>

                <h3 className="font-playfair text-3xl font-bold text-foreground mb-2">
                  {pkg.name}
                </h3>
                <p className="font-poppins text-muted-foreground text-sm mb-4">
                  {pkg.duration}
                </p>
                <div className="mb-6">
                  <span className="font-playfair text-4xl font-bold text-foreground">
                    {pkg.price}
                  </span>
                </div>

                <ul className="space-y-3 mb-8 flex-grow">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span className="font-poppins text-sm text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={scrollToBooking}
                  className={`w-full py-3 rounded-full font-poppins font-semibold transition-all ${
                    pkg.featured
                      ? "bg-accent text-accent-foreground hover:shadow-[var(--shadow-gold)]"
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  }`}
                >
                  Book Now
                </motion.button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
