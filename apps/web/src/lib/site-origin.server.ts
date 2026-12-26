export function siteOrigin(request: Request): string {
	const configuredOrigin = process.env.SITE_URL?.trim();

	const url = new URL(configuredOrigin || request.url);
	const hostname = url.hostname.replace(/^\[|\]$/g, '');

	if (url.protocol !== 'http:' && url.protocol !== 'https:') {
		throw new Error('SITE_URL must use the http or https protocol.');
	}

	if (
		!configuredOrigin &&
		process.env.NODE_ENV === 'production' &&
		(hostname === 'localhost' ||
			hostname === '127.0.0.1' ||
			hostname === '::1' ||
			hostname === '0.0.0.0')
	) {
		return 'https://kalyra-static.pages.dev';
	}

	return url.origin;
}
