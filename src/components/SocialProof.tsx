import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Star, Quote } from "lucide-react";

const reviews = [
  { name: "Ananya S.", text: "The vibe is unmatched! Best cafe in Kota, hands down. The cold brew is *chef's kiss*.", rating: 5 },
  { name: "Rohit K.", text: "Perfect place to study and chill. The ambience is so warm and inviting. Been coming here every week.", rating: 5 },
  { name: "Priya M.", text: "Had the most amazing date night here. The lighting, the music, the coffee — everything was perfect.", rating: 5 },
  { name: "Arjun T.", text: "Their croissants are addictive! And the caramel macchiato? Easily the best I've had in this city.", rating: 5 },
  { name: "Sneha R.", text: "This place understands aesthetics. Every corner is Instagram-worthy. Love the cozy seating!", rating: 4 },
  { name: "Dev P.", text: "Finally a place in Kota that feels like the cafes I visited in Bangalore. Amazing quality.", rating: 5 },
];

const SocialProof = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset((prev) => (prev + 1) % reviews.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const visibleReviews = [...reviews, ...reviews].slice(offset, offset + 3);

  return (
    <section id="reviews" className="py-24 md:py-32 section-padding overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-primary font-body font-medium">
            What People Say
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 mb-4">
            Loved by <span className="gradient-text italic">Kota</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {visibleReviews.map((review, i) => (
            <motion.div
              key={`${review.name}-${offset}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-xl p-8 relative"
            >
              <Quote size={32} className="text-primary/20 absolute top-6 right-6" />
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-primary fill-primary" />
                ))}
              </div>
              <p className="text-foreground/80 font-body leading-relaxed mb-6 text-sm">
                "{review.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-display font-bold text-primary text-sm">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="font-body font-semibold text-sm text-foreground">{review.name}</div>
                  <div className="text-xs text-muted-foreground font-body">Google Review</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
