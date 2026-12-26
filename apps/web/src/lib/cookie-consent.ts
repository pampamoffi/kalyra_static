const STORAGE_KEY = 'kalyra-cookie-consent';
const PREFERENCES_EVENT = 'kalyra:cookie-preferences-requested';

export const CookieConsentCategory = {
	Analytics: 'analytics',
	Marketing: 'marketing',
	PlatformAnalytics: 'platformAnalytics',
} as const;

export type CookieConsentCategory =
	(typeof CookieConsentCategory)[keyof typeof CookieConsentCategory];

export type CookieConsent = Record<CookieConsentCategory, boolean>;

const OPTIONAL_CATEGORIES: CookieConsentCategory[] = [
	CookieConsentCategory.Analytics,
	CookieConsentCategory.Marketing,
	CookieConsentCategory.PlatformAnalytics,
];

function isCookieConsent(value: unknown): value is CookieConsent {
	return (
		typeof value === 'object' &&
		value !== null &&
		OPTIONAL_CATEGORIES.every(
			category =>
				Object.prototype.hasOwnProperty.call(value, category) &&
				typeof Reflect.get(value, category) === 'boolean',
		)
	);
}

function readConsent(): CookieConsent | null {
	if (typeof window === 'undefined') {
		return null;
	}

	const stored = window.localStorage.getItem(STORAGE_KEY);

	if (stored === null) {
		return null;
	}

	let value: unknown;

	try {
		value = JSON.parse(stored);
	} catch (error) {
		throw new Error('Saved cookie preferences are invalid JSON.', { cause: error });
	}

	if (!isCookieConsent(value)) {
		throw new Error('Saved cookie preferences have an invalid format.');
	}

	return value;
}

export function hasConsentDecision(): boolean {
	return readConsent() !== null;
}

export function isConsentGranted(category: CookieConsentCategory): boolean {
	return readConsent()?.[category] ?? false;
}

export function saveConsent(consent: CookieConsent): void {
	if (typeof window === 'undefined') {
		throw new Error('Cookie preferences can only be saved in a browser.');
	}

	window.localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
}

export function acceptAllCookies(): void {
	saveConsent({
		analytics: true,
		marketing: true,
		platformAnalytics: true,
	});
}

export function rejectOptionalCookies(): void {
	saveConsent({
		analytics: false,
		marketing: false,
		platformAnalytics: false,
	});
}

export function onCookiePreferencesRequested(listener: () => void): () => void {
	if (typeof window === 'undefined') {
		return () => {};
	}

	window.addEventListener(PREFERENCES_EVENT, listener);
	return () => window.removeEventListener(PREFERENCES_EVENT, listener);
}

export function openCookiePreferences(): void {
	if (typeof window === 'undefined') {
		throw new Error('Cookie preferences can only be opened in a browser.');
	}

	window.dispatchEvent(new Event(PREFERENCES_EVENT));
}
