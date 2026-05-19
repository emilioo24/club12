import fs from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import { teams as T, standings as S, matches as M, players as P } from './data.js';
import type { Team, Standing, Match, Player } from './data.js';

export type MatchStatus = 'scheduled' | 'live' | 'halftime' | 'finished';

export interface MatchEvent {
	id: string;
	minute: number;
	type: 'goal' | 'yellow' | 'red';
	teamId: number;
	playerName: string;
}

export interface LiveMatch {
	id: string;
	homeId: number;
	awayId: number;
	homeGoals: number;
	awayGoals: number;
	status: MatchStatus;
	half: 1 | 2;
	startedAt: number | null;
	addedTime: number;
	round: number;
	date: string;
	events: MatchEvent[];
}

interface User {
	username: string;
	password: string;
	role: 'admin' | 'referee';
	displayName: string;
}

interface Session {
	token: string;
	username: string;
	role: 'admin' | 'referee';
	expiresAt: number;
}

interface DB {
	teams: Team[];
	standings: Standing[];
	matches: Match[];
	players: Player[];
	liveMatches: LiveMatch[];
	users: User[];
	sessions: Session[];
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

function loadDB(): DB {
	if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
	if (!fs.existsSync(DB_FILE)) {
		const init: DB = {
			teams: T, standings: S, matches: M, players: P,
			liveMatches: [],
			users: [
				{ username: 'admin',   password: 'club12admin', role: 'admin',   displayName: 'Administrador' },
				{ username: 'arbitro', password: 'arbitro123',  role: 'referee', displayName: 'Árbitro' },
			],
			sessions: [],
		};
		fs.writeFileSync(DB_FILE, JSON.stringify(init, null, 2));
		return init;
	}
	return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8')) as DB;
}

let db = loadDB();

function save() {
	db.sessions = db.sessions.filter(s => s.expiresAt > Date.now());
	fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

// ─── Read ─────────────────────────────────────────────────
export const getTeams    = () => db.teams;
export const getTeam     = (id: number) => db.teams.find(t => t.id === id)!;
export const getStandings = () => [...db.standings].sort((a, b) => b.pts - a.pts || (b.gf - b.gc) - (a.gf - a.gc));
export const getMatches  = () => db.matches;
export const getPlayers  = () => db.players;
export const getLiveMatches = () => db.liveMatches;
export const getLiveMatch = (id: string) => db.liveMatches.find(m => m.id === id) ?? null;

// ─── Live match CRUD ──────────────────────────────────────
export function createLiveMatch(data: Pick<LiveMatch, 'homeId' | 'awayId' | 'round' | 'date'>): LiveMatch {
	const match: LiveMatch = {
		...data,
		id: randomUUID(),
		homeGoals: 0, awayGoals: 0,
		status: 'scheduled', half: 1,
		startedAt: null, addedTime: 0, events: [],
	};
	db.liveMatches.push(match);
	save();
	return match;
}

export function updateLiveMatch(id: string, updates: Partial<LiveMatch>) {
	const idx = db.liveMatches.findIndex(m => m.id === id);
	if (idx === -1) return null;
	db.liveMatches[idx] = { ...db.liveMatches[idx], ...updates };
	save();
	return db.liveMatches[idx];
}

export function addMatchEvent(matchId: string, event: Omit<MatchEvent, 'id'>): LiveMatch | null {
	const match = getLiveMatch(matchId);
	if (!match) return null;
	match.events.push({ ...event, id: randomUUID() });
	if (event.type === 'goal') {
		if (event.teamId === match.homeId) match.homeGoals++;
		else match.awayGoals++;
	}
	save();
	return match;
}

export function undoLastGoal(matchId: string, teamId: number): LiveMatch | null {
	const match = getLiveMatch(matchId);
	if (!match) return null;
	const rev = [...match.events].reverse();
	const idx = rev.findIndex(e => e.type === 'goal' && e.teamId === teamId);
	if (idx !== -1) {
		match.events.splice(match.events.length - 1 - idx, 1);
		if (teamId === match.homeId) match.homeGoals = Math.max(0, match.homeGoals - 1);
		else match.awayGoals = Math.max(0, match.awayGoals - 1);
		save();
	}
	return match;
}

export function deleteLiveMatch(id: string) {
	db.liveMatches = db.liveMatches.filter(m => m.id !== id);
	save();
}

// ─── Auth ─────────────────────────────────────────────────
export const findUser = (u: string, p: string) =>
	db.users.find(x => x.username === u && x.password === p) ?? null;

export function createSession(username: string, role: 'admin' | 'referee'): string {
	const token = randomUUID();
	db.sessions = db.sessions.filter(s => s.username !== username);
	db.sessions.push({ token, username, role, expiresAt: Date.now() + 86_400_000 });
	save();
	return token;
}

export const getSession = (token: string) =>
	db.sessions.find(s => s.token === token && s.expiresAt > Date.now()) ?? null;

export function deleteSession(token: string) {
	db.sessions = db.sessions.filter(s => s.token !== token);
	save();
}
