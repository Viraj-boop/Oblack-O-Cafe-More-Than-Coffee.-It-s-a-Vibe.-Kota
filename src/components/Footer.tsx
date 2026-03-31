import { Instagram, Facebook, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12 section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <div>
            <a href="#" className="font-display text-xl font-bold">
              <span className="gradient-text">Oblack O</span>
              <span className="text-foreground"> Cafe</span>
            </a>
            <p className="text-muted-foreground text-sm font-body mt-2">
              Kota's finest coffee experience.
            </p>
          </div>

          {/* Links */}
          <div className="flex justify-center gap-8">
            {["About", "Menu", "Experience", "Visit"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm text-muted-foreground hover:text-primary transition-colors font-body"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Social */}
          <div className="flex justify-end gap-4">
            {[
              { icon: Instagram, href: "#" },
              { icon: Facebook, href: "#" },
              { icon: Twitter, href: "#" },
            ].map(({ icon: Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground font-body">
            © 2026 Oblack O Cafe. All rights reserved. Made with ☕ in Kota, Rajasthan.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
