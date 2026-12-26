export function siteOrigin(request: Request): string {
	const configuredOrigin = process.env.SITE_URL?.trim();

	if (!configuredOrigin) {
		return new URL(request.url).origin;
	}

	const url = new URL(configuredOrigin);

	if (url.protocol !== 'http:' && url.protocol !== 'https:') {
		throw new Error('SITE_URL must use the http or https protocol.');
	}

	return url.origin;
}
