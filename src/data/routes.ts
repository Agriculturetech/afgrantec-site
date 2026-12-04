/**
 * Rutas públicas del sitio, usadas por el sitemap servido en dev.
 * La build de producción usa @astrojs/sitemap, que genera el índice real.
 */
export const publicRoutes = ["/", "/inicio/", "/privacidad/"] as const;
