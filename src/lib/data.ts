export interface Team {
	id: number;
	name: string;
	short: string;
	color: string;
	bg: string;
}

export interface Standing {
	teamId: number;
	pos: number;
	pj: number;
	pg: number;
	pe: number;
	pp: number;
	gf: number;
	gc: number;
	pts: number;
}

export interface Match {
	id: number;
	date: string;
	round: number;
	homeId: number;
	awayId: number;
	homeGoals: number;
	awayGoals: number;
}

export interface Player {
	id: number;
	name: string;
	teamId: number;
	pos: string;
	goals: number;
	assists: number;
	pj: number;
	photo: string;
}

export const teams: Team[] = [
	{ id: 1, name: 'Los Guerreros FC', short: 'GUE', color: '#fff', bg: '#c0392b' },
	{ id: 2, name: 'Deportivo Estrella', short: 'EST', color: '#fff', bg: '#2980b9' },
	{ id: 3, name: 'Atlético Norte', short: 'NOR', color: '#fff', bg: '#27ae60' },
	{ id: 4, name: 'Real Libertad', short: 'LIB', color: '#000', bg: '#f1c40f' },
	{ id: 5, name: 'FC Dinamita', short: 'DIN', color: '#fff', bg: '#8e44ad' },
	{ id: 6, name: 'Los Halcones', short: 'HAL', color: '#fff', bg: '#e67e22' },
	{ id: 7, name: 'Unión Centro', short: 'UNI', color: '#fff', bg: '#2c3e50' },
	{ id: 8, name: 'Club Progreso', short: 'PRO', color: '#fff', bg: '#16a085' },
];

export const standings: Standing[] = [
	{ teamId: 1, pos: 1, pj: 10, pg: 8, pe: 1, pp: 1, gf: 24, gc: 9,  pts: 25 },
	{ teamId: 3, pos: 2, pj: 10, pg: 7, pe: 2, pp: 1, gf: 21, gc: 11, pts: 23 },
	{ teamId: 2, pos: 3, pj: 10, pg: 6, pe: 1, pp: 3, gf: 18, gc: 12, pts: 19 },
	{ teamId: 8, pos: 4, pj: 10, pg: 5, pe: 3, pp: 2, gf: 17, gc: 13, pts: 18 },
	{ teamId: 4, pos: 5, pj: 10, pg: 4, pe: 3, pp: 3, gf: 15, gc: 15, pts: 15 },
	{ teamId: 6, pos: 6, pj: 10, pg: 3, pe: 2, pp: 5, gf: 12, gc: 18, pts: 11 },
	{ teamId: 5, pos: 7, pj: 10, pg: 2, pe: 1, pp: 7, gf:  9, gc: 22, pts:  7 },
	{ teamId: 7, pos: 8, pj: 10, pg: 1, pe: 1, pp: 8, gf:  6, gc: 26, pts:  4 },
];

export const matches: Match[] = [
	{ id: 1,  date: '2026-05-11', round: 10, homeId: 1, awayId: 2, homeGoals: 3, awayGoals: 1 },
	{ id: 2,  date: '2026-05-11', round: 10, homeId: 3, awayId: 4, homeGoals: 2, awayGoals: 2 },
	{ id: 3,  date: '2026-05-11', round: 10, homeId: 8, awayId: 6, homeGoals: 1, awayGoals: 0 },
	{ id: 4,  date: '2026-05-11', round: 10, homeId: 5, awayId: 7, homeGoals: 2, awayGoals: 1 },
	{ id: 5,  date: '2026-05-04', round: 9,  homeId: 2, awayId: 3, homeGoals: 1, awayGoals: 3 },
	{ id: 6,  date: '2026-05-04', round: 9,  homeId: 4, awayId: 1, homeGoals: 0, awayGoals: 2 },
	{ id: 7,  date: '2026-05-04', round: 9,  homeId: 6, awayId: 5, homeGoals: 2, awayGoals: 0 },
	{ id: 8,  date: '2026-05-04', round: 9,  homeId: 7, awayId: 8, homeGoals: 0, awayGoals: 3 },
	{ id: 9,  date: '2026-04-27', round: 8,  homeId: 1, awayId: 8, homeGoals: 4, awayGoals: 1 },
	{ id: 10, date: '2026-04-27', round: 8,  homeId: 3, awayId: 5, homeGoals: 3, awayGoals: 0 },
	{ id: 11, date: '2026-04-27', round: 8,  homeId: 2, awayId: 7, homeGoals: 2, awayGoals: 0 },
	{ id: 12, date: '2026-04-27', round: 8,  homeId: 4, awayId: 6, homeGoals: 1, awayGoals: 1 },
];

export const players: Player[] = [
	{ id: 1,  name: 'Rodrigo Méndez',    teamId: 1, pos: 'Delantero',  goals: 12, assists: 4, pj: 10, photo: 'RM' },
	{ id: 2,  name: 'Carlos Vega',       teamId: 3, pos: 'Delantero',  goals: 9,  assists: 5, pj: 10, photo: 'CV' },
	{ id: 3,  name: 'Martín López',      teamId: 2, pos: 'Mediocampo', goals: 7,  assists: 8, pj: 10, photo: 'ML' },
	{ id: 4,  name: 'Esteban Ruiz',      teamId: 8, pos: 'Delantero',  goals: 7,  assists: 2, pj: 9,  photo: 'ER' },
	{ id: 5,  name: 'Nicolás Herrera',   teamId: 1, pos: 'Mediocampo', goals: 6,  assists: 6, pj: 10, photo: 'NH' },
	{ id: 6,  name: 'Diego Paredes',     teamId: 3, pos: 'Defensa',    goals: 4,  assists: 3, pj: 10, photo: 'DP' },
	{ id: 7,  name: 'Andrés Castillo',   teamId: 4, pos: 'Delantero',  goals: 6,  assists: 1, pj: 9,  photo: 'AC' },
	{ id: 8,  name: 'Felipe Morales',    teamId: 8, pos: 'Mediocampo', goals: 3,  assists: 9, pj: 10, photo: 'FM' },
	{ id: 9,  name: 'Gustavo Ibáñez',    teamId: 2, pos: 'Delantero',  goals: 5,  assists: 3, pj: 8,  photo: 'GI' },
	{ id: 10, name: 'Pablo Contreras',   teamId: 6, pos: 'Delantero',  goals: 5,  assists: 1, pj: 10, photo: 'PC' },
];

export function getTeam(id: number): Team {
	return teams.find(t => t.id === id)!;
}
