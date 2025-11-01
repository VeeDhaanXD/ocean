import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SPLINE_SCENE_URL } from "@/config/spline";

const Hero = () => {
  const scrollToBooking = () => {
    const element = document.getElementById("booking");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* SPLINE 3D BOAT INTEGRATION */}
      <div className="absolute inset-0 -z-10">
        <iframe
          src="https://my.spline.design/animatedpaperboat-52ZgaD8Xox4hWsn88xIfHFM2/"
          frameBorder="0"
          width="100%"
          height="100%"
          allow="autoplay; fullscreen"
          className="w-full h-full"
        ></iframe>
      </div>

      {/* Subtle gradient overlay for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-transparent pointer-events-none z-0"></div>

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl text-left" // 👈 text aligned left now
        >
<h1 className="font-['Marcellus_SC'] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-4 leading-snug text-left tracking-[2px] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]">
  Set Sail in Style
</h1>




<p
  className="font-light text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mb-10 leading-relaxed text-left tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
>
  Experience Luxury on the Ocean
</p>


        </motion.div>

        {/* Keep the button same position (centered) */}
        <motion.div className="absolute inset-x-0 bottom-24 flex justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToBooking}
            className="bg-yellow-500 text-black px-10 py-4 rounded-full font-poppins font-semibold text-lg hover:bg-yellow-400 transition-all inline-flex items-center gap-2 shadow-lg"
          >
            Book Your Voyage
            <ChevronDown className="h-5 w-5" />
          </motion.button>
        </motion.div>

        {/* Bottom floating arrow (unchanged) */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="h-8 w-8 text-white/70" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
