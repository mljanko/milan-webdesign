import type { MetadataRoute } from "next";

const BASE = "https://milan-webdesign.ch";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${BASE}/leistungen`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE}/preise`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE}/referenzen`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE}/ueber-mich`,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${BASE}/kontakt`,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${BASE}/website-vorschlag`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${BASE}/impressum`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE}/datenschutz`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
