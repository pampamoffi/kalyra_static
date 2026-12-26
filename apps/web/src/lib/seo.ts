import type { MetaDescriptor } from 'react-router';

type SeoContext = {
	matches: Array<{ id: string; loaderData?: unknown }>;
	location: { pathname: string };
};

type SeoOptions = {
	title: string;
	description: string;
	image?: string;
	jsonLd?: Record<string, unknown>[];
};

function rootOrigin(matches: SeoContext['matches']): string | undefined {
	const rootData = matches.find(match => match.id === 'root')?.loaderData;

	if (
		rootData &&
		typeof rootData === 'object' &&
		'origin' in rootData &&
		typeof rootData.origin === 'string'
	) {
		return rootData.origin;
	}
}

export function seo(
	{ matches, location }: SeoContext,
	{ title, description, image, jsonLd = [] }: SeoOptions,
): MetaDescriptor[] {
	const origin = rootOrigin(matches);
	const canonical = origin ? new URL(location.pathname, origin).href : undefined;
	const imageUrl = image && origin ? new URL(image, origin).href : image;
	const metadata: MetaDescriptor[] = [
		{ title },
		{ name: 'description', content: description },
		{ property: 'og:title', content: title },
		{ property: 'og:description', content: description },
		{ name: 'twitter:card', content: 'summary_large_image' },
	];

	if (canonical) {
		metadata.push(
			{ tagName: 'link', rel: 'canonical', href: canonical },
			{ property: 'og:url', content: canonical },
		);
	}

	if (imageUrl) {
		metadata.push(
			{ property: 'og:image', content: imageUrl },
			{ name: 'twitter:image', content: imageUrl },
		);
	}

	if (jsonLd.length > 0) {
		metadata.push({ 'script:ld+json': jsonLd });
	}

	return metadata;
}
