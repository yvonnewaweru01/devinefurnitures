import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LOGO } from "@/lib/products";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Login — Devine Furnitures" }] }),
  component: LoginPage,
});

function LoginPage() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const navigate = useNavigate();
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 md:grid-cols-2 md:px-8">
      <div className="hidden flex-col justify-between rounded-lg bg-gradient-warm p-10 shadow-elegant md:flex">
        <img src={LOGO} alt="Devine Furnitures" className="h-20 w-20 rounded-full shadow-gold" />
        <div>
          <h2 className="font-serif text-4xl leading-tight">Step inside Devine.</h2>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Save your favorite pieces, track your orders, and customize new furniture to your space.
          </p>
        </div>
      </div>
      <div className="rounded-lg border border-border bg-card p-10 shadow-elegant">
        <h1 className="font-serif text-3xl">{mode === "in" ? "Welcome back" : "Create account"}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {mode === "in" ? "Sign in to your Devine account." : "Begin your Devine journey."}
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            toast.success(mode === "in" ? "Signed in" : "Account created");
            navigate({ to: "/home" });
          }}
          className="mt-8 space-y-4"
        >
          {mode === "up" && (
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" required placeholder="Jane Doe" />
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required placeholder="you@example.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="pwd">Password</Label>
            <Input id="pwd" type="password" required placeholder="••••••••" />
          </div>
          <Button type="submit" className="w-full bg-gradient-gold text-gold-foreground hover:opacity-90 shadow-gold">
            {mode === "in" ? "Sign In" : "Create Account"}
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          {mode === "in" ? "New to Devine?" : "Already with us?"}{" "}
          <button onClick={() => setMode(mode === "in" ? "up" : "in")} className="text-gold hover:underline">
            {mode === "in" ? "Create an account" : "Sign in"}
          </button>
        </p>
        <p className="mt-2 text-center text-xs text-muted-foreground">
          <Link to="/home" className="hover:text-gold">← Back to home</Link>
        </p>
      </div>
    </div>
  );
}