/**
 * Normalize an i18next language code (e.g. "en-US", "fr-CH") to "en" or "fr".
 */
export function getLocalizedLang(language?: string): "en" | "fr" {
	return language?.toLowerCase().startsWith("en") ? "en" : "fr";
}

/**
 * Convert an arbitrary title or slug into a clean URL-safe slug without trailing hyphens.
 */
export function slugify(text: string): string {
	return text
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
}

/**
 * Estimate reading time from Markdown content at ~200 words per minute.
 */
export function calculateReadTime(
	content: string,
	wordsPerMinute = 200,
): string {
	const plainText = content
		.replace(/```[a-zA-Z0-9_-]*\n?/g, " ")
		.replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
		.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
		.replace(/[#>*_~`|-]/g, " ");
	const matches = plainText.match(/\S+/g);
	const words = matches ? matches.length : 0;
	const minutes = Math.max(1, Math.ceil(words / wordsPerMinute));
	return `${minutes} min`;
}
