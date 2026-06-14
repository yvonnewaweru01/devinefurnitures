import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Truck, Sparkles, Star } from "lucide-react";
import { collections } from "@/lib/products";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/home")({
  head: () => ({
    meta: [
      { title: "Devine Furnitures — Elegant Home Furniture in Nairobi" },
      { name: "description", content: "Coffee tables, consoles, sofas, bar stools, TV stands and mirrors — handcrafted in Nairobi. Beige, brown and gold elegance." },
      { property: "og:title", content: "Devine Furnitures" },
      { property: "og:description", content: "Elegant, handcrafted home furniture in Nairobi." },
    ],
  }),
  component: Home,
});

const reviews = [
  { name: "Amina K.", text: "The coffee table is a sculpture. People walk in and stop." },
  { name: "James M.", text: "Sofas are firm, plush, beautifully finished. Worth every shilling." },
  { name: "Wanjiru N.", text: "They built a TV stand to my exact wall. Flawless." },
  { name: "David O.", text: "Pay on delivery sealed it for me. Showed up perfect." },
  { name: "Priya S.", text: "The arched mirror transformed my hallway. Stunning." },
  { name: "Brian T.", text: "Bar stools feel custom-made. Gold legs, dreamy linen." },
  { name: "Faith W.", text: "Customization was effortless — they got my brief instantly." },
  { name: "Kevin A.", text: "Elegant, classy, and well-priced. I'll be back." },
];

function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <img src={hero} alt="Elegant living room by Devine Furnitures" width={1920} height={1080}
          className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
        <div className="mx-auto max-w-7xl px-4 py-28 md:px-8 md:py-40">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Devine Furnitures · Nairobi</p>
          <h1 className="mt-5 max-w-2xl font-serif text-5xl leading-[1.05] md:text-7xl">
            Furniture that <span className="italic text-gold">whispers</span> luxury.
          </h1>
          <p className="mt-6 max-w-xl text-base text-muted-foreground md:text-lg">
            Coffee tables, consoles, sofas, bar stools, TV stands and mirrors —
            handcrafted in beige, brown and gold for spaces that deserve more.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-gradient-gold text-gold-foreground hover:opacity-90 shadow-gold">
              <a href="#collections">Explore Collections <ArrowRight className="ml-1 h-4 w-4" /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-foreground/30">
              <Link to="/contact">Visit Showroom</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section id="collections" className="mx-auto max-w-7xl px-4 py-24 md:px-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Product Lines</p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">Our Collections</h2>
          </div>
          <p className="hidden max-w-sm text-sm text-muted-foreground md:block">
            Six lines, one philosophy — quiet materials, considered proportions, golden detail.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((c) => (
            <Link key={c.slug} to="/collection/$slug" params={{ slug: c.slug }}
              className="group relative overflow-hidden rounded-lg border border-border bg-card shadow-elegant transition-transform hover:-translate-y-1">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={c.icon} alt={c.name} loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-2xl">{c.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs uppercase tracking-[0.2em] text-gold">
                  View collection <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Why Devine</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">Three quiet promises.</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { icon: Award, title: "Quality Craftsmanship", text: "Joinery you can run your hand along. Finishes that age beautifully. Made by hand, signed by makers." },
              { icon: Truck, title: "Payment on Delivery", text: "Pay when your piece arrives in your home, inspected and approved. No risk, no rush." },
              { icon: Sparkles, title: "Customize Your Space", text: "Bring us a sketch, a Pinterest board, a wall measurement. We'll build it to your inch and your taste." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-lg border border-border bg-card p-8 shadow-elegant">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-gold text-gold-foreground shadow-gold">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 font-serif text-2xl">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS — horizontal marquee */}
      <section className="overflow-hidden py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Kind Words</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">From our clients.</h2>
        </div>
        <div className="mt-12 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee gap-6">
            {[...reviews, ...reviews].map((r, i) => (
              <figure key={i} className="w-[340px] shrink-0 rounded-lg border border-border bg-card p-6 shadow-elegant">
                <div className="flex gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}
                </div>
                <blockquote className="mt-4 font-serif text-lg leading-snug">"{r.text}"</blockquote>
                <figcaption className="mt-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">— {r.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
