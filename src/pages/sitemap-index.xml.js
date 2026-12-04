import { publicRoutes } from "../data/routes";

export const GET = ({ site, generator }) => {
  const base = new URL(site ?? "http://localhost:4321");
  const urls = publicRoutes.map((path) => new URL(path, base).href);

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((url) => `  <url><loc>${url}</loc></url>`)
    .join("\n")}\n</urlset>\n`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "X-Generator": generator ?? "Astro",
    },
  });
};
