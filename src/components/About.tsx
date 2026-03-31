import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import baristaImage from "@/assets/barista.jpg";
import interiorImage from "@/assets/cafe-interior.jpg";

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 section-padding" ref={ref}>
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        {/* Images */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <img
              src={baristaImage}
              alt="Barista crafting coffee"
              className="rounded-2xl w-full aspect-[3/4] object-cover"
              loading="lazy"
              width={800}
              height={1000}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40, y: 40 }}
            animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -bottom-8 -right-4 md:-right-8 w-2/3 z-20"
          >
            <img
              src={interiorImage}
              alt="Cafe interior"
              className="rounded-xl aspect-video object-cover border-4 border-background shadow-2xl"
              loading="lazy"
              width={1024}
              height={1024}
            />
          </motion.div>
          {/* Gold accent shape */}
          <div className="absolute -top-4 -left-4 w-24 h-24 rounded-full bg-primary/10 blur-2xl" />
        </div>

        {/* Text */}
        <div className="md:pl-8">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-xs tracking-[0.3em] uppercase text-primary font-body font-medium"
          >
            Our Story
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-3xl md:text-5xl font-bold mt-4 mb-6 leading-tight"
          >
            Crafted With
            <br />
            <span className="gradient-text italic">Passion & Soul</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-muted-foreground font-body leading-relaxed mb-6"
          >
            Born in the heart of Kota, Oblack O Cafe isn't just a place — it's a
            feeling. We started with a simple belief: every person deserves a space
            where time slows down, conversations flow, and coffee becomes an
            experience.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-muted-foreground font-body leading-relaxed mb-8"
          >
            From hand-selected beans to the warm glow of our Edison lights, every
            detail is curated to make you feel at home — whether you're here for
            a study session, a first date, or just escaping the noise.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex gap-8"
          >
            {[
              { number: "500+", label: "Happy Faces Daily" },
              { number: "50+", label: "Crafted Beverages" },
              { number: "4.5★", label: "Google Rating" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl md:text-3xl font-bold text-primary">
                  {stat.number}
                </div>
                <div className="text-xs text-muted-foreground font-body mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
