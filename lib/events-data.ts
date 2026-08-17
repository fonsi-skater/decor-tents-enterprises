export type EventItem = {
  slug: string;
  name: string;
  type: string;
  location: string;
  guestCapacity: string;
  description: string;
  servicesProvided: string[];
};

export const events: EventItem[] = [
  {
    slug: "luxury-outdoor-wedding-nairobi",
    name: "Luxury Outdoor Wedding",
    type: "Weddings",
    location: "Nairobi",
    guestCapacity: "400 guests",
    description:
      "A fully styled outdoor wedding featuring a high peak tent, custom draping, floral installations and evening lighting design.",
    servicesProvided: ["Tent Hire", "Event Decor", "Furniture", "Lighting", "Transport & Logistics"],
  },
  {
    slug: "corporate-agm-nairobi",
    name: "Annual General Meeting",
    type: "Corporate",
    location: "Nairobi",
    guestCapacity: "600 guests",
    description:
      "A large-scale corporate AGM for a leading bank, featuring a clear-span structure, branded staging and full AV integration.",
    servicesProvided: ["Corporate Events", "Tent Hire", "Transport & Logistics", "Event Planning"],
  },
  {
    slug: "product-launch-westlands",
    name: "Product Launch",
    type: "Corporate",
    location: "Westlands, Nairobi",
    guestCapacity: "250 guests",
    description:
      "A high-energy product launch event with custom branded structures, stage design and coordinated logistics for a multinational client.",
    servicesProvided: ["Event Planning", "Tent Manufacturing", "Event Decor", "Transport & Logistics"],
  },
  {
    slug: "milestone-birthday-karen",
    name: "Milestone Birthday Celebration",
    type: "Parties",
    location: "Karen, Nairobi",
    guestCapacity: "120 guests",
    description:
      "An intimate garden celebration featuring a transparent tent, ambient lighting and bespoke furniture styling.",
    servicesProvided: ["Tent Hire", "Event Decor", "Furniture"],
  },
];
