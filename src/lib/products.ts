export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
};

export type Collection = {
  slug: string;
  name: string;
  tagline: string;
  icon: string;
  hero: string;
  products: Product[];
};

import logo from "@/assets/devine-logo.jpeg.asset.json";
import coffeeIcon from "@/assets/coffee-table-icon.jpeg.asset.json";
import mirrorIcon from "@/assets/mirror-icon.jpeg.asset.json";
import console_ from "@/assets/console.jpg";
import sofa from "@/assets/sofa.jpg";
import barstool from "@/assets/barstool.jpg";
import tvstand from "@/assets/tvstand.jpg";

export const LOGO = logo.url;

const make = (slug: string, img: string, base: number, names: string[]): Product[] =>
  names.map((n, i) => ({
    id: `${slug}-${i + 1}`,
    name: n,
    price: base + i * 7500,
    image: img,
    description: "Handcrafted in Nairobi from premium materials with a signature Devine finish.",
  }));

export const collections: Collection[] = [
  {
    slug: "coffee-tables",
    name: "Coffee Tables",
    tagline: "Marble, brass and quiet drama for the heart of the room.",
    icon: coffeeIcon.url,
    hero: coffeeIcon.url,
    products: make("ct", coffeeIcon.url, 38000, [
      "Kintsugi Marble Round", "Fluted Ivory Pedestal", "Veined Gold Pillar", "Ribbed Cream Drum",
    ]),
  },
  {
    slug: "consoles",
    name: "Consoles",
    tagline: "Sculpted entryways and statement hallways.",
    icon: console_,
    hero: console_,
    products: make("co", console_, 52000, [
      "Column Console", "Fluted Hallway Console", "Sandstone Entry Console", "Gold Trim Console",
    ]),
  },
  {
    slug: "sofas",
    name: "Sofas",
    tagline: "Plush sit, tailored lines, golden grounded feet.",
    icon: sofa,
    hero: sofa,
    products: make("sf", sofa, 145000, [
      "Devine Three-Seater", "Cream Tuxedo Sofa", "Velvet Lounge", "Modular Beige Sectional",
    ]),
  },
  {
    slug: "bar-stools",
    name: "Bar Stools",
    tagline: "Counter-height comfort for the modern kitchen island.",
    icon: barstool,
    hero: barstool,
    products: make("bs", barstool, 22000, [
      "Brass Swivel Stool", "Upholstered Counter Stool", "Sand Linen Stool", "Gold Frame Stool",
    ]),
  },
  {
    slug: "tv-stands",
    name: "TV Stands",
    tagline: "Fluted media units that frame the screen, not fight it.",
    icon: tvstand,
    hero: tvstand,
    products: make("tv", tvstand, 68000, [
      "Fluted Media Console", "Ivory Floating Unit", "Gold-Trim TV Stand", "Wide Lounge Console",
    ]),
  },
  {
    slug: "mirrors",
    name: "Mirrors",
    tagline: "Arched, framed, oversized — light, doubled.",
    icon: mirrorIcon.url,
    hero: mirrorIcon.url,
    products: make("mr", mirrorIcon.url, 28000, [
      "Arched Full-Length", "Slim Gold Standing Mirror", "Round Brass Wall Mirror", "Black Arch Floor Mirror",
    ]),
  },
];

export const getCollection = (slug: string) =>
  collections.find((c) => c.slug === slug);

export const KES = (n: number) =>
  new Intl.NumberFormat("en-KE", { style: "currency", currency: "KES", maximumFractionDigits: 0 }).format(n);