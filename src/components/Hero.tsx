import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroImage from "@/assets/hero-coffee.jpg";

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <motion.img
          src={heroImage}
          alt="Premium coffee at Oblack O Cafe"
          className="w-full h-full object-cover"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
          width={1920}
          height={1080}
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--gradient-hero)" }}
        />
        <div className="absolute inset-0 bg-background/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4"
        >
          <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-primary font-body font-medium">
            Kota's Finest Coffee Experience
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] mb-6 max-w-5xl"
        >
          More Than Coffee.
          <br />
          <span className="gradient-text italic">It's a Vibe.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-muted-foreground text-base md:text-lg max-w-xl mb-10 font-body leading-relaxed"
        >
          Where every sip tells a story and every corner is crafted for moments
          that matter.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#menu"
            className="px-8 py-3.5 rounded-full font-body font-semibold text-sm bg-primary text-primary-foreground hover:opacity-90 transition-all duration-300 hover:shadow-[0_4px_30px_hsla(32,60%,58%,0.3)]"
          >
            View Menu
          </a>
          <a
            href="#location"
            className="px-8 py-3.5 rounded-full font-body font-semibold text-sm border border-foreground/20 text-foreground hover:bg-foreground/5 transition-all duration-300"
          >
            Visit Us
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground font-body">
          Scroll
        </span>
        <ChevronDown size={18} className="text-primary animate-scroll-hint" />
      </motion.div>
    </section>
  );
};

export default Hero;
