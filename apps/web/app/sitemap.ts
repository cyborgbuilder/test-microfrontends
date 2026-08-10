import type { MetadataRoute } from "next";

const baseUrl = "https://corporate-poc-web.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/contact", "/careers"].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date("2026-08-10"),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7
  }));
}
