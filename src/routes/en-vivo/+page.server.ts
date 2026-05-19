import type { PageServerLoad } from './$types';
import { getLiveMatches, getTeam, getTeams } from '$lib/store.server';

export const load: PageServerLoad = () => {
	const teams = getTeams();
	const matches = getLiveMatches().map(m => ({
		...m,
		homeTeam: getTeam(m.homeId),
		awayTeam: getTeam(m.awayId),
	}));
	return { matches, teams };
};
