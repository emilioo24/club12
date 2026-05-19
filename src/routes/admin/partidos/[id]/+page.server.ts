import type { PageServerLoad, Actions } from './$types';
import { fail, error } from '@sveltejs/kit';
import { getLiveMatch, getTeam, getPlayers, updateLiveMatch, addMatchEvent, undoLastGoal, getLiveMatches } from '$lib/store.server';
import { broadcast } from '$lib/sse.server';

export const load: PageServerLoad = ({ params }) => {
	const match = getLiveMatch(params.id);
	if (!match) throw error(404, 'Partido no encontrado');
	return {
		match,
		homeTeam: getTeam(match.homeId),
		awayTeam: getTeam(match.awayId),
		homePlayers: getPlayers().filter(p => p.teamId === match.homeId),
		awayPlayers: getPlayers().filter(p => p.teamId === match.awayId),
	};
};

function calcMinute(match: ReturnType<typeof getLiveMatch>): number {
	if (!match || !match.startedAt) return 1;
	const elapsed = Math.floor((Date.now() - match.startedAt) / 60000);
	return match.half === 1 ? elapsed + 1 : 45 + elapsed + 1;
}

export const actions: Actions = {
	startMatch: async ({ params }) => {
		updateLiveMatch(params.id, { status: 'live', half: 1, startedAt: Date.now() });
		broadcast(getLiveMatches());
	},
	halfTime: async ({ params }) => {
		updateLiveMatch(params.id, { status: 'halftime' });
		broadcast(getLiveMatches());
	},
	startSecond: async ({ params }) => {
		updateLiveMatch(params.id, { status: 'live', half: 2, startedAt: Date.now() });
		broadcast(getLiveMatches());
	},
	endMatch: async ({ params }) => {
		updateLiveMatch(params.id, { status: 'finished' });
		broadcast(getLiveMatches());
	},
	addTime: async ({ params }) => {
		const match = getLiveMatch(params.id);
		if (!match) return fail(404);
		updateLiveMatch(params.id, { addedTime: match.addedTime + 1 });
		broadcast(getLiveMatches());
	},

	addGoal: async ({ params, request }) => {
		const fd = await request.formData();
		const teamId = Number(fd.get('teamId'));
		const playerName = String(fd.get('playerName') || 'Desconocido').trim();
		const match = getLiveMatch(params.id);
		if (!match) return fail(404);
		addMatchEvent(params.id, { minute: calcMinute(match), type: 'goal', teamId, playerName });
		broadcast(getLiveMatches());
	},

	addYellow: async ({ params, request }) => {
		const fd = await request.formData();
		const teamId = Number(fd.get('teamId'));
		const playerName = String(fd.get('playerName') || 'Desconocido').trim();
		const match = getLiveMatch(params.id);
		if (!match) return fail(404);
		addMatchEvent(params.id, { minute: calcMinute(match), type: 'yellow', teamId, playerName });
		broadcast(getLiveMatches());
	},

	addRed: async ({ params, request }) => {
		const fd = await request.formData();
		const teamId = Number(fd.get('teamId'));
		const playerName = String(fd.get('playerName') || 'Desconocido').trim();
		const match = getLiveMatch(params.id);
		if (!match) return fail(404);
		addMatchEvent(params.id, { minute: calcMinute(match), type: 'red', teamId, playerName });
		broadcast(getLiveMatches());
	},

	undoGoal: async ({ params, request }) => {
		const fd = await request.formData();
		undoLastGoal(params.id, Number(fd.get('teamId')));
		broadcast(getLiveMatches());
	},
};
