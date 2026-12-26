import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
	index('routes/home.tsx'),
	route('ropa', 'routes/ropa.tsx'),
	route('joyeria', 'routes/joyeria.tsx'),
	route('activacion', 'routes/activacion.tsx'),
	route('esencia', 'routes/esencia.tsx'),
	route('contacto', 'routes/contacto.tsx'),
	route('privacidad', 'routes/privacidad.tsx'),
	route('sitemap.xml', 'routes/sitemap.xml.ts'),
	route('robots.txt', 'routes/robots.txt.ts'),
	route('llms.txt', 'routes/generated-llms.txt.ts'),
	route('api/health', 'routes/api.health.ts'),
	route('api/*', 'routes/api.$.ts'),
] satisfies RouteConfig;
