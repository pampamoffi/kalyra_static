import compression from 'compression';
import express from 'express';
import morgan from 'morgan';
import { resolve } from 'node:path';

const app = express();
const staticDirectory = resolve('build/client');

app.disable('x-powered-by');
app.use(compression());
app.use(morgan('combined'));
app.use(express.static(staticDirectory));
app.use((request, response, next) => {
	if (request.method !== 'GET' && request.method !== 'HEAD') {
		next();
		return;
	}

	response.sendFile(resolve(staticDirectory, '__spa-fallback.html'), error => {
		if (error) {
			next(error);
		}
	});
});

const port = Number(process.env.PORT ?? 3000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
	throw new Error('PORT must be an integer between 1 and 65535.');
}

app.listen(port, '0.0.0.0', () => {
	console.log(`Kalyra Statycs is listening on port ${port}.`);
});
