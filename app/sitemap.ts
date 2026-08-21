import type { MetadataRoute } from "next";
import { getAllTents, getAllEvents } from "@/lib/sanity";

const baseUrl = "https://decor-tents-enterprises.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/services",
    "/services/event-planning",
    "/services/tent-manufacturing",
    "/services/tent-hire",
    "/services/event-decor",
    "/services/transport-logistics",
    "/services/corporate-events",
    "/tents",
    "/events",
    "/about",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  let tentRoutes: MetadataRoute.Sitemap = [];
  let eventRoutes: MetadataRoute.Sitemap = [];

  try {
    const tents = await getAllTents();
    tentRoutes = tents.map((tent) => ({
      url: `${baseUrl}/tents/${tent.slug.current}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));
  } catch {
    tentRoutes = [];
  }

  try {
    const events = await getAllEvents();
    eventRoutes = events.map((event) => ({
      url: `${baseUrl}/events/${event.slug.current}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));
  } catch {
    eventRoutes = [];
  }

  return [...staticRoutes, ...tentRoutes, ...eventRoutes];
}
