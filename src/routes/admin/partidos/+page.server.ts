import type { PageServerLoad, Actions } from './$types';
import { getLiveMatches, getTeam, deleteLiveMatch } from '$lib/store.server';

export const load: PageServerLoad = () => {
	const matches = getLiveMatches().map(m => ({
		...m,
		homeTeam: getTeam(m.homeId),
		awayTeam: getTeam(m.awayId),
	}));
	return { matches };
};

export const actions: Actions = {
	delete: async ({ request }) => {
		const fd = await request.formData();
		deleteLiveMatch(String(fd.get('id')));
	},
};
