import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { getCollection, KES, collections, type Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { ShoppingBag } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/collection/$slug")({
  head: ({ params }) => {
    const c = getCollection(params.slug);
    return {
      meta: [
        { title: c ? `${c.name} — Devine Furnitures` : "Collection — Devine Furnitures" },
        { name: "description", content: c?.tagline ?? "Devine Furnitures collection." },
        { property: "og:title", content: c ? `${c.name} — Devine Furnitures` : "Devine Furnitures" },
        { property: "og:description", content: c?.tagline ?? "" },
        ...(c ? [{ property: "og:image", content: c.hero }] : []),
      ],
    };
  },
  loader: ({ params }) => {
    const c = getCollection(params.slug);
    if (!c) throw notFound();
    return c;
  },
  component: CollectionPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="font-serif text-4xl">Collection not found</h1>
      <Link to="/home" className="mt-4 inline-block text-gold hover:underline">← Back home</Link>
    </div>
  ),
});

function CollectionPage() {
  const c = Route.useLoaderData();
  const { add } = useCart();

  return (
    <div>
      <section className="relative isolate overflow-hidden border-b border-border">
        <img src={c.hero} alt={c.name} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        <div className="mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Collection</p>
          <h1 className="mt-4 font-serif text-5xl md:text-7xl">{c.name}</h1>
          <p className="mt-4 max-w-xl text-base text-muted-foreground md:text-lg">{c.tagline}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {c.products.map((p: Product) => (
            <article key={p.id} className="group overflow-hidden rounded-lg border border-border bg-card shadow-elegant">
              <div className="aspect-square overflow-hidden">
                <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl">{p.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="font-serif text-xl text-gold">{KES(p.price)}</span>
                  <Button
                    size="sm"
                    className="bg-gradient-gold text-gold-foreground shadow-gold hover:opacity-90"
                    onClick={() => { add({ id: p.id, name: p.name, price: p.price, image: p.image }); toast.success(`${p.name} added to cart`); }}
                  >
                    <ShoppingBag className="mr-1 h-3 w-3" /> Add
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-secondary py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Explore More</p>
          <h2 className="mt-3 font-serif text-3xl">Other Collections</h2>
          <div className="mt-8 flex flex-wrap gap-3">
            {collections.filter((x) => x.slug !== c.slug).map((x) => (
              <Link key={x.slug} to="/collection/$slug" params={{ slug: x.slug }}
                className="rounded-full border border-border bg-card px-5 py-2 text-sm hover:border-gold hover:text-gold">
                {x.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}