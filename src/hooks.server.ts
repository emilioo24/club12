import type { Handle } from '@sveltejs/kit';
import { getSession } from '$lib/store.server';
import { redirect } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	const token = event.cookies.get('session') ?? '';
	event.locals.session = getSession(token);

	const { pathname } = event.url;
	if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/login')) {
		if (!event.locals.session) throw redirect(303, '/admin/login');
	}

	return resolve(event);
};
