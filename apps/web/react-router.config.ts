import type { Config } from '@react-router/dev/config';

export default {
	appDirectory: 'src',
	ssr: false,
	prerender: [
		'/',
		'/ropa',
		'/joyeria',
		'/activacion',
		'/esencia',
		'/contacto',
		'/privacidad',
		'/sitemap.xml',
		'/robots.txt',
		'/llms.txt',
	],
} satisfies Config;
