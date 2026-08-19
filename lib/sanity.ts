import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-01-01",
  useCdn: true,
});

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: any) {
  return builder.image(source);
}

export type SanityTent = {
  _id: string;
  name: string;
  slug: { current: string };
  category?: string;
  suitable?: string;
  capacity?: string;
  sizes?: string[];
  description?: string;
  features?: string[];
  coverImage?: any;
  gallery?: any[];
  videoUrl?: string;
};

export type SanityEvent = {
  _id: string;
  name: string;
  slug: { current: string };
  eventType?: string;
  location?: string;
  guestCapacity?: string;
  description?: string;
  servicesProvided?: string[];
  coverImage?: any;
  beforeImage?: any;
  setupImages?: any[];
  afterImage?: any;
  gallery?: any[];
  videoUrl?: string;
};

export async function getAllTents(): Promise<SanityTent[]> {
  return sanityClient.fetch(
    `*[_type == "tent" && published == true] | order(_createdAt asc)`
  );
}

export async function getTentBySlug(slug: string): Promise<SanityTent | null> {
  return sanityClient.fetch(
    `*[_type == "tent" && slug.current == $slug][0]`,
    { slug }
  );
}

export async function getAllEvents(): Promise<SanityEvent[]> {
  return sanityClient.fetch(
    `*[_type == "event" && published == true] | order(_createdAt desc)`
  );
}

export async function getEventBySlug(slug: string): Promise<SanityEvent | null> {
  return sanityClient.fetch(
    `*[_type == "event" && slug.current == $slug][0]`,
    { slug }
  );
}
