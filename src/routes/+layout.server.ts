import type { LayoutServerLoad } from './$types';
import { getLiveMatches } from '$lib/store.server';

export const load: LayoutServerLoad = () => {
	const liveCount = getLiveMatches().filter(m => m.status === 'live' || m.status === 'halftime').length;
	return { liveCount };
};
