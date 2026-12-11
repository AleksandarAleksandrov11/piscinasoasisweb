# Piscinas Oasis

Web de Piscinas Oasis (Madrid): Inicio, Servicios, Sobre nosotros y Contacto.
Hecha con TanStack Start + React + Tailwind y lista para desplegar en Vercel.

## Desarrollo

```sh
bun install   # o npm install
bun run dev   # http://localhost:8080
```

## Despliegue en Vercel

Importa el repositorio en Vercel; `vercel.json` ya define la instalación y la compilación
(Nitro genera `.vercel/output`). No hace falta configurar nada más.

- **Dominio**: el sitemap, el `canonical` y las vistas previas al compartir usan el dominio de
  producción de Vercel. Si usas un dominio propio, añade la variable de entorno
  `VITE_SITE_URL` (p. ej. `https://www.piscinasoasis.es`) y vuelve a desplegar.
- **Imágenes**: en `public/images/`. Imagen para compartir: `public/og-image.jpg` (1200×630).
- **Favicon**: `public/favicon.ico` y PNGs en `public/`.
- **SEO**: `/sitemap.xml` y `/robots.txt` se generan automáticamente.
