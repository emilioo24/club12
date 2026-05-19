<script lang="ts">
	import { players, getTeam } from '$lib/data';

	type SortKey = 'goals' | 'assists' | 'pj';
	let sortBy = $state<SortKey>('goals');

	const sorted = $derived([...players].sort((a, b) => {
		if (sortBy === 'goals') return b.goals - a.goals || b.assists - a.assists;
		if (sortBy === 'assists') return b.assists - a.assists || b.goals - a.goals;
		return b.pj - a.pj;
	}));
</script>

<svelte:head><title>Jugadores · Club 12</title></svelte:head>

<div class="page-header">
	<h1>Jugadores Destacados</h1>
	<p>Estadísticas individuales — Temporada 2026</p>
</div>

<div class="filters">
	<button class:active={sortBy === 'goals'} onclick={() => sortBy = 'goals'}>⚽ Goleadores</button>
	<button class:active={sortBy === 'assists'} onclick={() => sortBy = 'assists'}>🎯 Asistencias</button>
	<button class:active={sortBy === 'pj'} onclick={() => sortBy = 'pj'}>📋 Partidos Jugados</button>
</div>

<div class="players-grid">
	{#each sorted as p, i}
		{@const team = getTeam(p.teamId)}
		<div class="player-card" class:top={i < 3}>
			{#if i < 3}
				<div class="rank-badge" class:gold={i===0} class:silver={i===1} class:bronze={i===2}>
					{i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}
				</div>
			{:else}
				<div class="rank-num">#{i + 1}</div>
			{/if}
			<div class="player-avatar" style="background:{team.bg};color:{team.color}">
				{p.photo}
			</div>
			<div class="player-info">
				<span class="player-name">{p.name}</span>
				<div class="player-meta">
					<span class="position-badge">{p.pos}</span>
					<span class="team-name-small" style="color:{team.bg}">{team.name}</span>
				</div>
			</div>
			<div class="player-stats">
				<div class="stat" class:highlight={sortBy === 'goals'}>
					<span class="stat-val">{p.goals}</span>
					<span class="stat-lbl">Goles</span>
				</div>
				<div class="stat" class:highlight={sortBy === 'assists'}>
					<span class="stat-val">{p.assists}</span>
					<span class="stat-lbl">Asist.</span>
				</div>
				<div class="stat" class:highlight={sortBy === 'pj'}>
					<span class="stat-val">{p.pj}</span>
					<span class="stat-lbl">PJ</span>
				</div>
			</div>
		</div>
	{/each}
</div>

<style>
	.page-header { margin-bottom: 1.5rem; }
	.page-header h1 { font-size: 1.6rem; font-weight: 800; color: #e6edf3; }
	.page-header p { font-size: 0.85rem; color: #484f58; margin-top: 0.25rem; }

	.filters {
		display: flex;
		gap: 0.5rem;
		margin-bottom: 1.5rem;
		flex-wrap: wrap;
	}
	.filters button {
		padding: 0.45rem 1rem;
		border-radius: 20px;
		border: 1px solid #21262d;
		background: #161b22;
		color: #8b949e;
		font-size: 0.82rem;
		cursor: pointer;
		transition: all 0.15s;
		font-weight: 500;
	}
	.filters button:hover { border-color: #2ecc71; color: #2ecc71; }
	.filters button.active { background: #1e8449; border-color: #2ecc71; color: #fff; }

	.players-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
		gap: 0.75rem;
	}

	.player-card {
		background: #161b22;
		border: 1px solid #21262d;
		border-radius: 10px;
		padding: 1rem 1.1rem;
		display: flex;
		align-items: center;
		gap: 0.85rem;
		transition: border-color 0.15s;
		position: relative;
	}
	.player-card:hover { border-color: #30363d; }
	.player-card.top { border-color: #2a6a40; background: #0f1f17; }

	.rank-badge {
		font-size: 1.3rem;
		min-width: 28px;
		text-align: center;
	}
	.rank-num {
		font-size: 0.72rem;
		color: #484f58;
		min-width: 28px;
		text-align: center;
		font-weight: 700;
	}

	.player-avatar {
		width: 48px;
		height: 48px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 0.7rem;
		font-weight: 800;
		flex-shrink: 0;
		border: 2px solid rgba(255,255,255,0.1);
	}

	.player-info {
		flex: 1;
		min-width: 0;
	}
	.player-name {
		display: block;
		font-size: 0.9rem;
		font-weight: 700;
		color: #e6edf3;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.player-meta {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin-top: 0.25rem;
		flex-wrap: wrap;
	}
	.position-badge {
		font-size: 0.65rem;
		background: #21262d;
		color: #8b949e;
		padding: 1px 7px;
		border-radius: 10px;
	}
	.team-name-small {
		font-size: 0.68rem;
		font-weight: 600;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.player-stats {
		display: flex;
		gap: 0.5rem;
		flex-shrink: 0;
	}
	.stat {
		display: flex;
		flex-direction: column;
		align-items: center;
		min-width: 36px;
		padding: 0.3rem 0.4rem;
		border-radius: 6px;
		transition: background 0.12s;
	}
	.stat.highlight {
		background: rgba(46, 204, 113, 0.1);
		border: 1px solid rgba(46, 204, 113, 0.2);
	}
	.stat-val {
		font-size: 1rem;
		font-weight: 800;
		color: #c9d1d9;
		line-height: 1;
	}
	.stat.highlight .stat-val { color: #2ecc71; }
	.stat-lbl { font-size: 0.6rem; color: #484f58; margin-top: 2px; }

	@media (max-width: 500px) {
		.players-grid { grid-template-columns: 1fr; }
	}
</style>
