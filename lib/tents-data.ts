export type Tent = {
  slug: string;
  name: string;
  category: string;
  suitable: string;
  capacity: string;
  sizes: string[];
  description: string;
  features: string[];
};

export const tents: Tent[] = [
  {
    slug: "high-peak-tent",
    name: "High Peak Tent",
    category: "High Peak",
    suitable: "Weddings · Large Gatherings",
    capacity: "150 - 800 guests",
    sizes: ["10x20m", "15x30m", "20x40m"],
    description:
      "A classic peaked roofline that gives a sense of grandeur, ideal for large weddings and celebrations.",
    features: ["Weatherproof canvas", "Optional side walls", "Custom lining available", "Sturdy steel frame"],
  },
  {
    slug: "clear-span-marquee",
    name: "Clear Span Marquee",
    category: "Clear Span",
    suitable: "Corporate Events · Exhibitions",
    capacity: "200 - 1,200 guests",
    sizes: ["15x30m", "20x50m", "30x60m"],
    description:
      "An open-interior structure with no center poles, giving full flexibility for layout and staging.",
    features: ["No center poles", "High clearance", "Ideal for staging/AV", "Modular sections"],
  },
  {
    slug: "transparent-tent",
    name: "Transparent Tent",
    category: "Clear/Transparent",
    suitable: "Weddings · Evening Events",
    capacity: "50 - 300 guests",
    sizes: ["8x16m", "10x20m", "15x25m"],
    description:
      "Fully transparent panels create a seamless indoor-outdoor feel, perfect for evening events under the stars.",
    features: ["Fully transparent walls and roof", "Ambient lighting compatible", "Climate control ready", "Elegant finish"],
  },
  {
    slug: "a-frame-structure",
    name: "A-Frame Structure",
    category: "A-Frame",
    suitable: "Private Parties · Outdoor Functions",
    capacity: "30 - 200 guests",
    sizes: ["5x10m", "8x16m", "10x20m"],
    description:
      "A versatile, cost-effective structure suited to intimate gatherings and outdoor functions.",
    features: ["Quick setup", "Cost-effective", "Suitable for uneven ground", "Optional flooring"],
  },
  {
    slug: "corporate-structure",
    name: "Corporate Structure",
    category: "Corporate",
    suitable: "Conferences · Product Launches",
    capacity: "100 - 1,000 guests",
    sizes: ["15x30m", "20x40m", "30x50m"],
    description:
      "Brandable, professional structures designed for corporate functions and large-scale productions.",
    features: ["Branding surfaces available", "AV and power ready", "Professional finish", "Scalable layout"],
  },
  {
    slug: "custom-structure",
    name: "Custom Structure",
    category: "Custom",
    suitable: "Unique · Large-Scale Events",
    capacity: "Custom",
    sizes: ["Built to spec"],
    description:
      "Designed and manufactured in-house for events with unique spatial or branding requirements.",
    features: ["In-house manufacturing", "Fully custom dimensions", "Brand-specific design", "Engineered for scale"],
  },
];
