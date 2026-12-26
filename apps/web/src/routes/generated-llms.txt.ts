import { brand } from '@/data/brand';

const CONTENT = `# ${brand}

> Ropa personalizada, joyería e intención.

${brand} es un sitio informativo sobre ropa con estampados personalizados, joyería de inspiración gótica y rockera, y un servicio espiritual opcional.

## Páginas
- Inicio: /
- Ropa: /ropa
- Joyería: /joyeria
- Activación o rezo: /activacion
- Nuestra esencia: /esencia
- Preparar una idea: /contacto
- Privacidad: /privacidad

## Información importante
- Este sitio no tramita pedidos ni procesa pagos.
- Las imágenes son referencias de estilo; la disponibilidad y los materiales se confirman por canales externos.
- La activación y el rezo son opcionales, simbólicos y no garantizan resultados.
- Los canales de atención todavía no están publicados.
`;

export function loader() {
	return new Response(CONTENT, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600',
		},
	});
}
