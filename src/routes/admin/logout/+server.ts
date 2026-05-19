import type { RequestHandler } from './$types';
import { deleteSession } from '$lib/store.server';
import { redirect } from '@sveltejs/kit';

export const POST: RequestHandler = ({ cookies }) => {
	const token = cookies.get('session') ?? '';
	deleteSession(token);
	cookies.delete('session', { path: '/' });
	throw redirect(303, '/admin/login');
};
