<script lang="ts">
	import { matches, getTeam } from '$lib/data';

	const byRound = matches.reduce((acc, m) => {
		if (!acc[m.round]) acc[m.round] = [];
		acc[m.round].push(m);
		return acc;
	}, {} as Record<number, typeof matches>);

	const rounds = Object.keys(byRound).map(Number).sort((a, b) => b - a);

	function result(homeGoals: number, awayGoals: number, side: 'home' | 'away') {
		if (homeGoals > awayGoals) return side === 'home' ? 'win' : 'loss';
		if (homeGoals < awayGoals) return side === 'home' ? 'loss' : 'win';
		return 'draw';
	}
</script>

<svelte:head><title>Resultados · Club 12</title></svelte:head>

<div class="page-header">
	<h1>Resultados</h1>
	<p>Todos los partidos de la temporada 2026</p>
</div>

{#each rounds as round}
	<div class="round-section">
		<div class="round-title">
			<span>Jornada {round}</span>
			<span class="round-date">{new Date(byRound[round][0].date + 'T12:00:00').toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
		</div>
		<div class="matches-grid">
			{#each byRound[round] as m}
				{@const home = getTeam(m.homeId)}
				{@const away = getTeam(m.awayId)}
				<div class="match-card">
					<div class="team-side">
						<div class="team-badge" style="background:{home.bg};color:{home.color}">{home.short}</div>
						<span class="team-name {result(m.homeGoals, m.awayGoals, 'home')}">{home.name}</span>
					</div>
					<div class="scoreboard">
						<span class="score-n {result(m.homeGoals, m.awayGoals, 'home')}">{m.homeGoals}</span>
						<span class="score-dash">-</span>
						<span class="score-n {result(m.homeGoals, m.awayGoals, 'away')}">{m.awayGoals}</span>
					</div>
					<div class="team-side right">
						<span class="team-name {result(m.homeGoals, m.awayGoals, 'away')}">{away.name}</span>
						<div class="team-badge" style="background:{away.bg};color:{away.color}">{away.short}</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
{/each}

<style>
	.page-header { margin-bottom: 1.5rem; }
	.page-header h1 { font-size: 1.6rem; font-weight: 800; color: #e6edf3; }
	.page-header p { font-size: 0.85rem; color: #484f58; margin-top: 0.25rem; }

	.round-section { margin-bottom: 2rem; }
	.round-title {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.6rem 1rem;
		background: #1e8449;
		border-radius: 8px 8px 0 0;
		font-weight: 700;
		font-size: 0.9rem;
		color: #fff;
	}
	.round-date { font-size: 0.75rem; font-weight: 400; opacity: 0.85; text-transform: capitalize; }

	.matches-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
		gap: 1px;
		background: #21262d;
		border: 1px solid #21262d;
		border-top: none;
		border-radius: 0 0 8px 8px;
		overflow: hidden;
	}

	.match-card {
		display: flex;
		align-items: center;
		padding: 1rem 1.25rem;
		background: #161b22;
		gap: 0.75rem;
		transition: background 0.12s;
	}
	.match-card:hover { background: #1c2128; }

	.team-side {
		flex: 1;
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}
	.team-side.right { justify-content: flex-end; }

	.team-badge {
		width: 34px;
		height: 34px;
		border-radius: 6px;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 0.62rem;
		font-weight: 800;
		letter-spacing: 0.3px;
		flex-shrink: 0;
	}
	.team-name {
		font-size: 0.82rem;
		font-weight: 500;
		color: #8b949e;
	}
	.team-name.win { color: #e6edf3; font-weight: 700; }
	.team-name.draw { color: #c9d1d9; }
	.team-name.loss { color: #484f58; }

	.scoreboard {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		min-width: 70px;
		justify-content: center;
		background: #0d1117;
		border-radius: 8px;
		padding: 0.4rem 0.75rem;
	}
	.score-n {
		font-size: 1.3rem;
		font-weight: 900;
		color: #8b949e;
		min-width: 18px;
		text-align: center;
	}
	.score-n.win { color: #2ecc71; }
	.score-n.draw { color: #e6edf3; }
	.score-dash { color: #484f58; font-weight: 300; }

	@media (max-width: 500px) {
		.team-name { display: none; }
		.matches-grid { grid-template-columns: 1fr; }
	}
</style>
