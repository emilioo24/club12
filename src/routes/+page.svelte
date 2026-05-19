<script lang="ts">
	import { teams, standings, matches, players, getTeam } from '$lib/data';

	const recentMatches = matches.slice(0, 4);
	const topStandings = standings.slice(0, 5);
	const topScorers = [...players].sort((a, b) => b.goals - a.goals).slice(0, 5);
</script>

<section class="hero">
	<div class="hero-content">
		<h1>Liga Club 12</h1>
		<p>Temporada 2026 · Liga de Aficionados</p>
	</div>
</section>

<div class="grid">
	<!-- Últimos Resultados -->
	<section class="card">
		<div class="card-header">
			<h2>Últimos Resultados</h2>
			<a href="/resultados" class="ver-mas">Ver todos →</a>
		</div>
		<div class="matches-list">
			{#each recentMatches as m}
				{@const home = getTeam(m.homeId)}
				{@const away = getTeam(m.awayId)}
				<div class="match-row">
					<span class="date-label">{new Date(m.date + 'T12:00:00').toLocaleDateString('es', { day: '2-digit', month: 'short' })}</span>
					<div class="match-teams">
						<div class="team-name-score">
							<span class="badge" style="background:{home.bg};color:{home.color}">{home.short}</span>
							<span class="tname">{home.name}</span>
						</div>
						<div class="score-box">
							<span class="score">{m.homeGoals}</span>
							<span class="sep">-</span>
							<span class="score">{m.awayGoals}</span>
						</div>
						<div class="team-name-score right">
							<span class="tname">{away.name}</span>
							<span class="badge" style="background:{away.bg};color:{away.color}">{away.short}</span>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</section>

	<!-- Tabla de Posiciones -->
	<section class="card">
		<div class="card-header">
			<h2>Tabla de Posiciones</h2>
			<a href="/tabla" class="ver-mas">Ver completa →</a>
		</div>
		<table class="standings-mini">
			<thead>
				<tr>
					<th>#</th>
					<th class="left">Equipo</th>
					<th>PJ</th>
					<th>PG</th>
					<th>GD</th>
					<th>Pts</th>
				</tr>
			</thead>
			<tbody>
				{#each topStandings as s, i}
					{@const team = getTeam(s.teamId)}
					<tr class:top3={i < 3}>
						<td class="pos-cell">
							{#if i === 0}<span class="pos-badge gold">{s.pos}</span>
							{:else if i === 1}<span class="pos-badge silver">{s.pos}</span>
							{:else if i === 2}<span class="pos-badge bronze">{s.pos}</span>
							{:else}<span class="pos-num">{s.pos}</span>{/if}
						</td>
						<td class="team-cell">
							<span class="dot" style="background:{team.bg}"></span>
							{team.name}
						</td>
						<td>{s.pj}</td>
						<td>{s.pg}</td>
						<td class:pos-gd={s.gf - s.gc >= 0} class:neg-gd={s.gf - s.gc < 0}>{s.gf - s.gc > 0 ? '+' : ''}{s.gf - s.gc}</td>
						<td class="pts">{s.pts}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</section>

	<!-- Goleadores -->
	<section class="card scorers-card">
		<div class="card-header">
			<h2>Goleadores</h2>
			<a href="/jugadores" class="ver-mas">Ver todos →</a>
		</div>
		<div class="scorers-list">
			{#each topScorers as p, i}
				{@const team = getTeam(p.teamId)}
				<div class="scorer-row">
					<span class="scorer-rank">{i + 1}</span>
					<div class="avatar" style="background:{team.bg};color:{team.color}">{p.photo}</div>
					<div class="scorer-info">
						<span class="scorer-name">{p.name}</span>
						<span class="scorer-team">{team.name} · {p.pos}</span>
					</div>
					<div class="scorer-stats">
						<span class="goals-badge">{p.goals} <small>goles</small></span>
					</div>
				</div>
			{/each}
		</div>
	</section>
</div>

<style>
	.hero {
		background: linear-gradient(135deg, #1a4731 0%, #0d5c2f 50%, #1a4731 100%);
		border-radius: 12px;
		padding: 3rem 2rem;
		margin-bottom: 2rem;
		text-align: center;
		border: 1px solid #2ecc71;
		position: relative;
		overflow: hidden;
	}
	.hero::before {
		content: '';
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(
			90deg, transparent, transparent 40px,
			rgba(255,255,255,0.02) 40px, rgba(255,255,255,0.02) 41px
		),
		repeating-linear-gradient(
			0deg, transparent, transparent 40px,
			rgba(255,255,255,0.02) 40px, rgba(255,255,255,0.02) 41px
		);
	}
	.hero-content { position: relative; }
	.hero h1 { font-size: 2.5rem; font-weight: 900; color: #2ecc71; margin-bottom: 0.5rem; }
	.hero p { color: #a8d5b5; font-size: 1rem; }

	.grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.5rem;
	}
	.scorers-card { grid-column: 1 / -1; }

	.card {
		background: #161b22;
		border: 1px solid #21262d;
		border-radius: 10px;
		padding: 1.25rem;
	}
	.card-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 1rem;
		padding-bottom: 0.75rem;
		border-bottom: 1px solid #21262d;
	}
	.card-header h2 { font-size: 1rem; font-weight: 700; color: #e6edf3; }
	.ver-mas { font-size: 0.78rem; color: #2ecc71; font-weight: 500; transition: opacity 0.15s; }
	.ver-mas:hover { opacity: 0.75; }

	/* Matches */
	.matches-list { display: flex; flex-direction: column; gap: 0.6rem; }
	.match-row {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.6rem 0.75rem;
		background: #0d1117;
		border-radius: 8px;
	}
	.date-label { font-size: 0.7rem; color: #484f58; min-width: 40px; }
	.match-teams { flex: 1; display: flex; align-items: center; gap: 0.5rem; }
	.team-name-score { display: flex; align-items: center; gap: 0.4rem; flex: 1; }
	.team-name-score.right { justify-content: flex-end; }
	.badge {
		font-size: 0.6rem;
		font-weight: 700;
		padding: 2px 6px;
		border-radius: 4px;
		letter-spacing: 0.5px;
	}
	.tname { font-size: 0.8rem; color: #c9d1d9; }
	.score-box { display: flex; align-items: center; gap: 0.3rem; min-width: 56px; justify-content: center; }
	.score { font-size: 1.1rem; font-weight: 800; color: #e6edf3; }
	.sep { color: #484f58; font-weight: 300; }

	/* Standings table */
	.standings-mini { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
	.standings-mini th {
		color: #484f58;
		font-size: 0.72rem;
		text-transform: uppercase;
		letter-spacing: 0.5px;
		padding: 0.4rem 0.5rem;
		text-align: center;
	}
	.standings-mini th.left { text-align: left; }
	.standings-mini td { padding: 0.5rem 0.5rem; text-align: center; color: #c9d1d9; }
	.standings-mini tr { border-bottom: 1px solid #21262d; }
	.standings-mini tr:last-child { border-bottom: none; }
	.standings-mini tr.top3 td { color: #e6edf3; }
	.pos-badge {
		display: inline-flex;
		width: 22px;
		height: 22px;
		border-radius: 50%;
		align-items: center;
		justify-content: center;
		font-size: 0.72rem;
		font-weight: 700;
	}
	.gold { background: #b8860b; color: #fff; }
	.silver { background: #6e6e6e; color: #fff; }
	.bronze { background: #8b4513; color: #fff; }
	.pos-num { color: #484f58; font-size: 0.8rem; }
	.team-cell { text-align: left !important; display: flex; align-items: center; gap: 0.5rem; }
	.dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
	.pts { font-weight: 800; color: #2ecc71 !important; }
	.pos-gd { color: #2ecc71 !important; }
	.neg-gd { color: #e74c3c !important; }

	/* Scorers */
	.scorers-list {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
		gap: 0.75rem;
	}
	.scorer-row {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.75rem;
		background: #0d1117;
		border-radius: 8px;
	}
	.scorer-rank { font-size: 0.7rem; color: #484f58; min-width: 14px; font-weight: 700; }
	.avatar {
		width: 38px;
		height: 38px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 0.65rem;
		font-weight: 700;
		flex-shrink: 0;
	}
	.scorer-info { flex: 1; min-width: 0; }
	.scorer-name { display: block; font-size: 0.85rem; font-weight: 600; color: #e6edf3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
	.scorer-team { font-size: 0.7rem; color: #484f58; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
	.goals-badge { font-size: 1rem; font-weight: 800; color: #2ecc71; white-space: nowrap; }
	.goals-badge small { font-size: 0.65rem; color: #484f58; font-weight: 400; }

	@media (max-width: 700px) {
		.grid { grid-template-columns: 1fr; }
		.scorers-card { grid-column: 1; }
		.hero h1 { font-size: 1.8rem; }
		.tname { display: none; }
	}
</style>
