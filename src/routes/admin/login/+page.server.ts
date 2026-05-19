import type { Actions, PageServerLoad } from './$types';
import { fail, redirect } from '@sveltejs/kit';
import { findUser, createSession } from '$lib/store.server';

export const load: PageServerLoad = ({ locals }) => {
	if (locals.session) throw redirect(303, '/admin/partidos');
};

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const fd = await request.formData();
		const username = String(fd.get('username') ?? '').trim();
		const password = String(fd.get('password') ?? '');

		const user = findUser(username, password);
		if (!user) return fail(401, { error: 'Usuario o contraseña incorrectos', username });

		const token = createSession(username, user.role);
		cookies.set('session', token, {
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			maxAge: 86_400,
			secure: false,
		});

		throw redirect(303, '/admin/partidos');
	},
};
