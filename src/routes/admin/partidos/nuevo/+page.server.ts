import type { PageServerLoad, Actions } from './$types';
import { fail, redirect } from '@sveltejs/kit';
import { getTeams, createLiveMatch } from '$lib/store.server';

export const load: PageServerLoad = () => ({ teams: getTeams() });

export const actions: Actions = {
	default: async ({ request }) => {
		const fd = await request.formData();
		const homeId = Number(fd.get('homeId'));
		const awayId = Number(fd.get('awayId'));
		const round = Number(fd.get('round'));
		const date = String(fd.get('date') ?? '');

		if (!homeId || !awayId || !round || !date)
			return fail(400, { error: 'Todos los campos son requeridos' });
		if (homeId === awayId)
			return fail(400, { error: 'Los equipos no pueden ser iguales' });

		const match = createLiveMatch({ homeId, awayId, round, date });
		throw redirect(303, `/admin/partidos/${match.id}`);
	},
};
