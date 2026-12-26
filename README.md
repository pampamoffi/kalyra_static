# Kalyra Statycs

Aplicación web de Kalyra Statycs.

## Desarrollo local

```sh
cd apps/web
npm install
npm run dev
```

Para compilar y validar el proyecto:

```sh
npm run typecheck
npm run lint
npm run build
```

El build prerenderiza las páginas estáticas para conservar el contenido y los
metadatos sin un servidor Node en producción. `SITE_URL` permite establecer la
URL pública para los enlaces canónicos y el sitemap; por defecto se usa
`https://kalyra-static.pages.dev` durante el build.

## Cloudflare Pages

En **Settings → Builds & deployments → Build configuration**, configura:

- Root directory: `apps/web`
- Framework preset: `Remix` (React Router)
- Build command: `npm run build`
- Build output directory: `build/client`

Si el sitio usa un dominio personalizado, define `SITE_URL` con ese origen en
las variables de entorno de build de Cloudflare Pages.

GitHub Actions ejecuta las comprobaciones de tipos, lint y compilación en cada
push y pull request dirigido a `main`.
