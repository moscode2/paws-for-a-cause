import { motion } from "framer-motion";
import { Heart, ArrowDown } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBanner}
          alt="A puppy and kitten cuddling in a sunny meadow"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/50" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full px-4 py-2 mb-6">
            <Heart className="h-4 w-4 text-soft-gold fill-soft-gold" />
            <span className="text-sm font-body text-warm-cream">
              Saving lives since 2010
            </span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-warm-cream mb-6 leading-tight"
        >
          Every Animal
          <br />
          Deserves <span className="text-gradient">Love</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="font-body text-lg md:text-xl text-warm-cream/80 max-w-2xl mx-auto mb-10"
        >
          We rescue, rehabilitate, and rehome animals in need. Join our mission
          to give every creature a second chance at a happy life.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#adopt"
            className="bg-gradient-warm text-primary-foreground px-8 py-3.5 rounded-full font-semibold text-lg hover:opacity-90 transition-opacity shadow-lg"
          >
            Adopt a Pet
          </a>
          <a
            href="#about"
            className="border-2 border-warm-cream/40 text-warm-cream px-8 py-3.5 rounded-full font-semibold text-lg hover:bg-warm-cream/10 transition-colors"
          >
            Our Mission
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ArrowDown className="h-6 w-6 text-warm-cream/60" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
