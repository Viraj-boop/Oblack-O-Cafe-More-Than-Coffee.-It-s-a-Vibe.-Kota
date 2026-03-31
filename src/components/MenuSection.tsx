import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star } from "lucide-react";
import foodImage from "@/assets/cafe-food.jpg";

const categories = ["Popular", "Coffee", "Beverages", "Snacks"] as const;

interface MenuItem {
  name: string;
  price: string;
  description: string;
  category: (typeof categories)[number];
  popular?: boolean;
}

const menuItems: MenuItem[] = [
  { name: "Signature Latte", price: "₹199", description: "Our house blend with velvety steamed milk and latte art", category: "Coffee", popular: true },
  { name: "Cold Brew", price: "₹179", description: "Slow-steeped 18 hours for a smooth, bold finish", category: "Coffee" },
  { name: "Espresso", price: "₹129", description: "Rich, concentrated shot of pure coffee bliss", category: "Coffee" },
  { name: "Caramel Macchiato", price: "₹219", description: "Layered espresso with vanilla and caramel drizzle", category: "Coffee", popular: true },
  { name: "Matcha Latte", price: "₹229", description: "Ceremonial grade matcha with creamy oat milk", category: "Beverages" },
  { name: "Berry Smoothie", price: "₹189", description: "Mixed berries blended with yogurt and honey", category: "Beverages" },
  { name: "Iced Chocolate", price: "₹169", description: "Belgian chocolate with cold milk and cream", category: "Beverages", popular: true },
  { name: "Fresh Lime Soda", price: "₹99", description: "Classic refresher with mint and a hint of sweetness", category: "Beverages" },
  { name: "Croissant", price: "₹149", description: "Buttery, flaky French pastry baked fresh daily", category: "Snacks", popular: true },
  { name: "Club Sandwich", price: "₹199", description: "Triple-decker with grilled veggies and cheese", category: "Snacks" },
  { name: "Garlic Bread", price: "₹129", description: "Crispy bread loaded with garlic butter and herbs", category: "Snacks" },
  { name: "Chocolate Brownie", price: "₹159", description: "Dense, fudgy brownie served warm with cream", category: "Snacks", popular: true },
];

const MenuSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState<(typeof categories)[number]>("Popular");

  const filtered = active === "Popular"
    ? menuItems.filter((i) => i.popular)
    : menuItems.filter((i) => i.category === active);

  return (
    <section id="menu" className="py-24 md:py-32 section-padding" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-primary font-body font-medium">
            The Menu
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 mb-4">
            Crafted to <span className="gradient-text italic">Perfection</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-lg mx-auto">
            Every item is made with love, premium ingredients, and a whole lot of soul.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center gap-2 mb-12 flex-wrap"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-body font-medium transition-all duration-300 ${
                active === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="glass-card rounded-xl p-6 hover-glow group cursor-pointer"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {item.name}
                    </h3>
                    {item.popular && (
                      <span className="flex items-center gap-0.5 text-[10px] tracking-wider uppercase text-primary font-body bg-primary/10 px-2 py-0.5 rounded-full">
                        <Star size={10} fill="currentColor" /> Popular
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <span className="font-display text-lg font-bold text-primary ml-4 whitespace-nowrap">
                  {item.price}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="https://wa.me/919999999999?text=Hi!%20I'd%20like%20to%20order%20from%20Oblack%20O%20Cafe"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-body font-semibold text-sm bg-[#25D366] text-primary-foreground hover:opacity-90 transition-all duration-300"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Order on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default MenuSection;
