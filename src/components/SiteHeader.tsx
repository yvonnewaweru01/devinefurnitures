import { Link } from "@tanstack/react-router";
import { ShoppingBag, Menu, Sun, Moon } from "lucide-react";
import { useCart } from "@/lib/cart";
import { LOGO, collections } from "@/lib/products";
import { useTheme } from "@/components/ThemeProvider";
import { useState } from "react";

export function SiteHeader() {
  const { count } = useCart();
  const { theme, toggle, mounted } = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 md:px-8">
        <Link to="/home" className="flex items-center gap-3">
          <img src={LOGO} alt="Devine Furnitures logo" className="h-12 w-12 rounded-full object-cover shadow-gold" />
          <span className="font-serif text-2xl tracking-wide text-foreground">
            Devine <span className="text-gold">Furnitures</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm uppercase tracking-[0.18em] md:flex">
          <Link to="/login" className="hover:text-gold transition-colors">Login</Link>
          <Link to="/home" className="hover:text-gold transition-colors">Home</Link>
          <div className="group relative">
            <button className="hover:text-gold transition-colors">Collections</button>
            <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
              <div className="w-56 rounded-md border border-border bg-card p-2 shadow-elegant">
                {collections.map((c) => (
                  <Link key={c.slug} to="/collection/$slug" params={{ slug: c.slug }}
                    className="block rounded px-3 py-2 text-xs tracking-wider hover:bg-secondary hover:text-gold">
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link to="/contact" className="hover:text-gold transition-colors">Contact</Link>
        </nav>
        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border hover:border-gold hover:text-gold transition-colors"
          >
            {mounted && theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link to="/cart" className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border hover:border-gold hover:text-gold transition-colors">
            <ShoppingBag className="h-4 w-4" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-semibold text-gold-foreground">
                {count}
              </span>
            )}
          </Link>
          <button onClick={() => setOpen(!open)} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border md:hidden">
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-border bg-card px-4 py-4 md:hidden">
          <Link to="/login" onClick={() => setOpen(false)} className="block py-2 text-sm uppercase tracking-wider">Login</Link>
          <Link to="/home" onClick={() => setOpen(false)} className="block py-2 text-sm uppercase tracking-wider">Home</Link>
          {collections.map((c) => (
            <Link key={c.slug} to="/collection/$slug" params={{ slug: c.slug }} onClick={() => setOpen(false)}
              className="block py-2 text-sm uppercase tracking-wider">{c.name}</Link>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)} className="block py-2 text-sm uppercase tracking-wider">Contact</Link>
        </div>
      )}
    </header>
  );
}