import { motion } from "framer-motion";
import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import yachtSunset from "@/assets/yacht-sunset-1.jpg";
import yachtDeck from "@/assets/yacht-deck.jpg";
import yachtCabin from "@/assets/yacht-cabin.jpg";
import oceanHorizon from "@/assets/ocean-horizon.jpg";
import yachtGuests from "@/assets/yacht-guests.jpg";
import yachtCaptain from "@/assets/yacht-captain.jpg";

const galleryImages = [
  { src: yachtSunset, caption: "The Sunset Voyage – Golden Hour Magic" },
  { src: yachtDeck, caption: "Deck Elegance – Premium Experience" },
  { src: yachtCabin, caption: "Luxury Interiors – Your Ocean Sanctuary" },
  { src: oceanHorizon, caption: "Endless Horizons – Pure Serenity" },
  { src: yachtGuests, caption: "Memorable Moments – Guest Excellence" },
  { src: yachtCaptain, caption: "Expert Navigation – Professional Crew" },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-5xl md:text-6xl font-bold text-foreground mb-4">
            Captain's Gallery
          </h2>
          <p className="font-poppins text-lg text-muted-foreground max-w-2xl mx-auto">
            A visual journey through unforgettable ocean experiences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-[var(--shadow-luxury)]"
              onClick={() => setSelectedImage(index)}
            >
              <img
                src={image.src}
                alt={image.caption}
                className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="font-poppins text-primary-foreground font-medium">
                  {image.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-5xl p-0 overflow-hidden">
            {selectedImage !== null && (
              <div className="relative">
                <img
                  src={galleryImages[selectedImage].src}
                  alt={galleryImages[selectedImage].caption}
                  className="w-full h-auto"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/90 to-transparent p-6">
                  <p className="font-poppins text-primary-foreground text-lg font-medium">
                    {galleryImages[selectedImage].caption}
                  </p>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Gallery;
