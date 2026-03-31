import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import heroImage from "@/assets/hero-coffee.jpg";

const FinalCTA = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-32 md:py-40 section-padding overflow-hidden" ref={ref}>
      {/* BG */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt=""
          className="w-full h-full object-cover opacity-20"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-background/80" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-xs tracking-[0.3em] uppercase text-primary font-body font-medium"
        >
          Don't Just Scroll — Show Up
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mt-6 mb-6 leading-tight"
        >
          Your Next Coffee Spot
          <br />
          <span className="gradient-text italic">is Waiting</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-muted-foreground font-body mb-10 text-lg"
        >
          Walk in. Sit down. Let the aroma do the rest.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#location"
            className="px-8 py-3.5 rounded-full font-body font-semibold text-sm bg-primary text-primary-foreground hover:opacity-90 transition-all duration-300 hover:shadow-[0_4px_30px_hsla(32,60%,58%,0.3)]"
          >
            Visit Today
          </a>
          <a
            href="https://wa.me/919999999999?text=Hi!%20I%20want%20to%20visit%20Oblack%20O%20Cafe!"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-body font-semibold text-sm bg-[#25D366] text-primary-foreground hover:opacity-90 transition-all"
          >
            Chat on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
