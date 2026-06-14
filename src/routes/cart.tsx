import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { KES } from "@/lib/products";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Your Cart — Devine Furnitures" }] }),
  component: CartPage,
});

function CartPage() {
  const { items, setQty, remove, total, clear } = useCart();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-8">
      <p className="text-xs uppercase tracking-[0.3em] text-gold">Your Selection</p>
      <h1 className="mt-3 font-serif text-5xl">Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="mt-16 rounded-lg border border-dashed border-border bg-card p-16 text-center">
          <ShoppingBag className="mx-auto h-12 w-12 text-gold" />
          <p className="mt-4 font-serif text-2xl">Your cart is empty.</p>
          <p className="mt-1 text-sm text-muted-foreground">Begin with a collection.</p>
          <Button asChild className="mt-6 bg-gradient-gold text-gold-foreground shadow-gold">
            <Link to="/home">Browse Collections</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
          <ul className="divide-y divide-border rounded-lg border border-border bg-card">
            {items.map((it) => (
              <li key={it.id} className="flex gap-4 p-5">
                <img src={it.image} alt={it.name} className="h-24 w-24 rounded object-cover" />
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex justify-between gap-2">
                    <h3 className="font-serif text-lg">{it.name}</h3>
                    <button onClick={() => remove(it.id)} className="text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex items-end justify-between">
                    <div className="inline-flex items-center rounded-md border border-border">
                      <button onClick={() => setQty(it.id, it.qty - 1)} className="px-2 py-1 hover:text-gold"><Minus className="h-3 w-3" /></button>
                      <span className="px-3 text-sm">{it.qty}</span>
                      <button onClick={() => setQty(it.id, it.qty + 1)} className="px-2 py-1 hover:text-gold"><Plus className="h-3 w-3" /></button>
                    </div>
                    <p className="font-serif text-lg text-gold">{KES(it.price * it.qty)}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="h-fit rounded-lg border border-border bg-card p-6 shadow-elegant">
            <h2 className="font-serif text-2xl">Order Summary</h2>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{KES(total)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Delivery</dt><dd className="text-gold">Pay on delivery</dd></div>
              <div className="my-4 border-t border-border" />
              <div className="flex justify-between text-base"><dt className="font-serif text-lg">Total</dt><dd className="font-serif text-lg text-gold">{KES(total)}</dd></div>
            </dl>
            <Button
              onClick={() => { toast.success("Order placed! We'll call to confirm delivery."); clear(); }}
              className="mt-6 w-full bg-gradient-gold text-gold-foreground shadow-gold hover:opacity-90"
            >
              Checkout
            </Button>
            <Button asChild variant="outline" className="mt-2 w-full">
              <Link to="/home">Continue shopping</Link>
            </Button>
          </aside>
        </div>
      )}
    </div>
  );
}