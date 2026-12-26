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

Configura `SITE_URL` en el entorno de despliegue para generar URLs canónicas;
si no se define, se usa el origen de la solicitud.

GitHub Actions ejecuta las comprobaciones de tipos, lint y compilación en cada
push y pull request dirigido a `main`.
