import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import hangoutImg from "@/assets/cafe-hangout.jpg";
import workImg from "@/assets/cafe-work.jpg";
import dateImg from "@/assets/cafe-date.jpg";
import interiorImg from "@/assets/cafe-interior.jpg";

const experiences = [
  { image: hangoutImg, label: "Hangout", span: "md:col-span-2 md:row-span-2" },
  { image: workImg, label: "Work" , span: "" },
  { image: dateImg, label: "Date", span: "" },
  { image: interiorImg, label: "Chill", span: "md:col-span-2" },
];

const Experience = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="py-24 md:py-32 section-padding" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-primary font-body font-medium">
            The Experience
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 mb-4">
            Your Space, <span className="gradient-text italic">Your Mood</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-lg mx-auto">
            Whether it's a creative sprint, a cozy date, or chaos with friends — we've got the perfect corner.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[220px]">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative rounded-xl overflow-hidden group cursor-pointer ${exp.span}`}
            >
              <img
                src={exp.image}
                alt={`${exp.label} at Oblack O Cafe`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              <div className="absolute bottom-4 left-4">
                <span className="font-display text-xl md:text-2xl font-bold text-foreground">
                  {exp.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
