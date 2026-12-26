/**
 * Unmatched `/api/*` paths answer with JSON instead of React Router's HTML
 * error document. More specific `/api/...` routes always win over this one.
 */
function notFound() {
	return Response.json({ error: 'Route not found' }, { status: 404 });
}

export function loader() {
	return notFound();
}

export function action() {
	return notFound();
}
