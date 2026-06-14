import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, MapPin, Mail, Clock, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Devine Furnitures" },
      { name: "description", content: "Visit our showroom in Fedha kwa Ndege, Nairobi. Call 0797 979 694 or drop us a message." },
      { property: "og:title", content: "Contact Us — Devine Furnitures" },
      { property: "og:description", content: "Get in touch with Devine Furnitures in Nairobi." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div>
      {/* HERO */}
      <section className="relative isolate overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-secondary via-background to-background" />
        <div className="mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Get in Touch</p>
          <h1 className="mt-4 font-serif text-5xl md:text-7xl">We would love to hear from you.</h1>
          <p className="mt-4 max-w-xl text-base text-muted-foreground md:text-lg">
            Visit our showroom, call us, or send a message — however you reach out, we are here to help you find the perfect piece.
          </p>
        </div>
      </section>

      {/* CONTACT CARDS */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: MapPin, title: "Showroom", text: "Fedha kwa Ndege, Nairobi" },
            { icon: Phone, title: "Phone", text: "0797 979 694" },
            { icon: Mail, title: "Email", text: "hello@devinefurnitures.co.ke" },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-lg border border-border bg-card p-8 shadow-elegant text-center">
              <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-gold text-gold-foreground shadow-gold">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-serif text-xl">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FORM + INFO */}
      <section className="border-t border-border bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* FORM */}
            <div className="rounded-lg border border-border bg-card p-8 shadow-elegant md:p-10">
              <h2 className="font-serif text-3xl">Send a message</h2>
              <p className="mt-1 text-sm text-muted-foreground">We usually reply within a few hours.</p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  toast.success("Message sent! We'll be in touch shortly.");
                  (e.target as HTMLFormElement).reset();
                }}
                className="mt-8 space-y-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="fname">First name</Label>
                    <Input id="fname" required placeholder="Jane" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lname">Last name</Label>
                    <Input id="lname" required placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cemail">Email</Label>
                  <Input id="cemail" type="email" required placeholder="you@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" required placeholder="Custom console inquiry" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" required rows={5} placeholder="Tell us what you are looking for..." />
                </div>
                <Button type="submit" className="w-full bg-gradient-gold text-gold-foreground hover:opacity-90 shadow-gold">
                  Send Message <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </form>
            </div>

            {/* HOURS & LOCATION */}
            <div className="flex flex-col justify-between">
              <div>
                <h2 className="font-serif text-3xl">Showroom hours</h2>
                <div className="mt-8 space-y-4">
                  {[
                    { day: "Monday — Friday", time: "9:00 AM — 6:00 PM" },
                    { day: "Saturday", time: "10:00 AM — 4:00 PM" },
                    { day: "Sunday", time: "Closed" },
                  ].map(({ day, time }) => (
                    <div key={day} className="flex items-center justify-between border-b border-border pb-3">
                      <span className="text-sm font-medium">{day}</span>
                      <span className="text-sm text-muted-foreground">{time}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 rounded-lg border border-border bg-card p-8 shadow-elegant">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 text-gold" />
                  <div>
                    <h4 className="font-serif text-lg">Prefer a home visit?</h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                      We offer complimentary consultations within Nairobi. Book a slot and we will bring the catalogue to you.
                    </p>
                    <p className="mt-3 text-sm font-medium text-gold">Call 0797 979 694 to schedule.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
