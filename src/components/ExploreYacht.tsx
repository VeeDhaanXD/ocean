import { motion } from "framer-motion";
import { Bed, Waves, Wine, Compass } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import yachtCabin from "@/assets/yacht-cabin.jpg";
import yachtDeck from "@/assets/yacht-deck.jpg";
import yachtCaptain from "@/assets/yacht-captain.jpg";

const features = [
  {
    icon: Bed,
    title: "Luxury Cabins",
    description: "Spacious, elegantly designed cabins with panoramic ocean views and premium amenities.",
    image: yachtCabin,
  },
  {
    icon: Waves,
    title: "Open Deck",
    description: "Expansive deck area perfect for sunbathing, dining, and enjoying the ocean breeze.",
    image: yachtDeck,
  },
  {
    icon: Wine,
    title: "Private Lounge",
    description: "Sophisticated lounge area with bar service and comfortable seating for relaxation.",
    image: yachtDeck,
  },
  {
    icon: Compass,
    title: "Captain's Cabin",
    description: "State-of-the-art navigation and control center with experienced crew at your service.",
    image: yachtCaptain,
  },
];

const ExploreYacht = () => {
  return (
    <section id="explore" className="py-24 bg-background relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+')] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif tracking-wide text-5xl md:text-6xl font-extrabold text-foreground mb-4 uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.25)]">
            Explore the Yacht
          </h2>
          <p className="font-poppins text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover every luxurious detail of your private ocean sanctuary
          </p>
        </motion.div>

        {/* Yacht Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 rounded-2xl overflow-hidden shadow-[var(--shadow-luxury)]"
        >
          <div className="aspect-video w-full relative">
            <img
              src="/ytc.jpg"
              alt="Luxury Yacht"
              className="w-full h-full object-cover brightness-90 hover:brightness-100 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex flex-col items-center justify-center text-white text-center">
              <h3 className="font-serif text-3xl md:text-4xl font-semibold mb-2 drop-shadow-lg">
                Sail Beyond Limits
              </h3>
              <p className="font-poppins text-base md:text-lg opacity-90">
                Experience the ocean like never before
              </p>
            </div>
          </div>
        </motion.div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Dialog>
                <DialogTrigger asChild>
                  <Card className="p-6 cursor-pointer hover:shadow-[var(--shadow-luxury)] transition-all duration-300 border-border/50 backdrop-blur-sm bg-card/80 group">
                    <div className="bg-gradient-ocean p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <feature.icon className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="font-poppins text-sm text-muted-foreground">
                      Click to explore
                    </p>
                  </Card>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="font-serif text-3xl">
                      {feature.title}
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <p className="font-poppins text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </DialogContent>
              </Dialog>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreYacht;
