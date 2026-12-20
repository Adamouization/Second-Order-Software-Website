import type { MetadataRoute } from "next";
import { origin, routes } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({ url: new URL(path, origin).href }));
}
