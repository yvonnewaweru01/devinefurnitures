import { Link } from "@tanstack/react-router";
import { Phone, MapPin, Instagram, Facebook, Twitter, Mail } from "lucide-react";
import { LOGO, collections } from "@/lib/products";

export function SiteFooter() {
  return (
    <footer id="contact" className="mt-24 border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src={LOGO} alt="Devine Furnitures" className="h-14 w-14 rounded-full object-cover" />
            <span className="font-serif text-2xl">Devine <span className="text-gold">Furnitures</span></span>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed opacity-80">
            Devine Furnitures crafts elegant home pieces with quiet luxury — beige, brown and gold,
            built by hand in Nairobi for spaces that deserve more.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Twitter, Mail].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-gold-foreground">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-serif text-lg text-gold">Collections</h4>
          <ul className="mt-4 space-y-2 text-sm opacity-85">
            {collections.map((c) => (
              <li key={c.slug}>
                <Link to="/collection/$slug" params={{ slug: c.slug }} className="hover:text-gold">{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-serif text-lg text-gold">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm opacity-85">
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-gold" /> Fedha kwa Ndege, Nairobi</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-gold" /> <a href="tel:+254797979694" className="hover:text-gold">0797 979 694</a></li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-gold" /> hello@devinefurnitures.co.ke</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gold/20 py-5 text-center text-xs opacity-70">
        © {new Date().getFullYear()} Devine Furnitures. Crafted with care in Nairobi.
      </div>
    </footer>
  );
}