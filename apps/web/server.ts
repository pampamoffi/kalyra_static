import compression from 'compression';
import express from 'express';
import morgan from 'morgan';
import type { ServerBuild } from 'react-router';
import { createRequestHandler } from '@react-router/express';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createServer as createViteServer } from 'vite';

const app = express();
const isDevelopment = process.env.NODE_ENV === 'development';

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null;
}

function isServerBuild(value: unknown): value is ServerBuild {
	if (!isRecord(value) || !isRecord(value.entry) || !isRecord(value.entry.module)) {
		return false;
	}

	const routeDiscovery = value.routeDiscovery;

	return (
		typeof value.entry.module.default === 'function' &&
		isRecord(value.routes) &&
		isRecord(value.assets) &&
		typeof value.publicPath === 'string' &&
		typeof value.assetsBuildDirectory === 'string' &&
		isRecord(value.future) &&
		typeof value.ssr === 'boolean' &&
		typeof value.isSpaMode === 'boolean' &&
		Array.isArray(value.prerender) &&
		isRecord(routeDiscovery) &&
		typeof routeDiscovery.mode === 'string' &&
		typeof routeDiscovery.manifestPath === 'string'
	);
}

app.disable('x-powered-by');
app.use(compression());
app.use(morgan(isDevelopment ? 'dev' : 'combined'));

if (isDevelopment) {
	const vite = await createViteServer({
		server: { middlewareMode: true },
	});

	app.use(vite.middlewares);
	app.use(createRequestHandler({
		build: async () => {
			const build = await vite.ssrLoadModule('virtual:react-router/server-build');

			if (!isServerBuild(build)) {
				throw new Error('Vite returned an invalid React Router server build.');
			}

			return build;
		},
		mode: 'development',
	}));
} else {
	app.use(express.static(resolve('build/client')));

	const buildUrl = pathToFileURL(resolve('build/server/index.js')).href;

	app.use(createRequestHandler({
		build: () => import(buildUrl),
		mode: process.env.NODE_ENV,
	}));
}

const port = Number(process.env.PORT ?? 3000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
	throw new Error('PORT must be an integer between 1 and 65535.');
}

app.listen(port, '0.0.0.0', () => {
	console.log(`Kalyra Statycs is listening on port ${port}.`);
});
