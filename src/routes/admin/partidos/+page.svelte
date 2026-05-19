<script lang="ts">
	import { enhance } from '$app/forms';
	let { data } = $props();

	const statusLabel: Record<string, string> = {
		scheduled: 'Pendiente',
		live: 'En Vivo',
		halftime: 'Descanso',
		finished: 'Finalizado',
	};
	const statusClass: Record<string, string> = {
		scheduled: 'sched',
		live: 'live',
		halftime: 'ht',
		finished: 'fin',
	};
</script>

<svelte:head><title>Partidos · Admin Club 12</title></svelte:head>

<div class="page-header">
	<div>
		<h1>Gestión de Partidos</h1>
		<p>Crea y administra partidos en tiempo real</p>
	</div>
	<a href="/admin/partidos/nuevo" class="btn-new">+ Nuevo Partido</a>
</div>

{#if data.matches.length === 0}
	<div class="empty">
		<p>No hay partidos creados aún.</p>
		<a href="/admin/partidos/nuevo" class="btn-new">+ Crear el primero</a>
	</div>
{:else}
	<div class="matches-list">
		{#each data.matches as m}
			<div class="match-row">
				<div class="match-info">
					<div class="teams">
						<span class="badge" style="background:{m.homeTeam.bg};color:{m.homeTeam.color}">{m.homeTeam.short}</span>
						<span class="name">{m.homeTeam.name}</span>
						{#if m.status !== 'scheduled'}
							<span class="score-inline">{m.homeGoals} - {m.awayGoals}</span>
						{:else}
							<span class="vs">vs</span>
						{/if}
						<span class="name">{m.awayTeam.name}</span>
						<span class="badge" style="background:{m.awayTeam.bg};color:{m.awayTeam.color}">{m.awayTeam.short}</span>
					</div>
					<div class="meta">
						<span>J{m.round}</span>
						<span>{new Date(m.date + 'T12:00:00').toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
					</div>
				</div>
				<div class="actions">
					<span class="status-badge {statusClass[m.status]}">
						{#if m.status === 'live'}<span class="dot"></span>{/if}
						{statusLabel[m.status]}
					</span>
					<a href="/admin/partidos/{m.id}" class="btn-manage">Gestionar</a>
					{#if m.status === 'finished' || m.status === 'scheduled'}
						<form method="POST" action="?/delete" use:enhance>
							<input type="hidden" name="id" value={m.id} />
							<button type="submit" class="btn-del" onclick={(e) => { if (!confirm('¿Eliminar partido?')) e.preventDefault(); }}>✕</button>
						</form>
					{/if}
				</div>
			</div>
		{/each}
	</div>
{/if}

<style>
	.page-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		margin-bottom: 1.5rem;
		gap: 1rem;
		flex-wrap: wrap;
	}
	h1 { font-size: 1.5rem; font-weight: 800; color: #e6edf3; }
	.page-header p { font-size: 0.85rem; color: #484f58; margin-top: 0.2rem; }

	.btn-new {
		background: #1e8449;
		color: #fff;
		padding: 0.55rem 1.1rem;
		border-radius: 8px;
		font-size: 0.85rem;
		font-weight: 700;
		white-space: nowrap;
		transition: background 0.15s;
	}
	.btn-new:hover { background: #27ae60; }

	.empty {
		text-align: center;
		padding: 3rem 1rem;
		color: #484f58;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1rem;
	}

	.matches-list { display: flex; flex-direction: column; gap: 0.6rem; }
	.match-row {
		background: #161b22;
		border: 1px solid #21262d;
		border-radius: 10px;
		padding: 1rem 1.25rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		flex-wrap: wrap;
	}
	.match-info { flex: 1; min-width: 0; }
	.teams { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; }
	.badge {
		font-size: 0.6rem;
		font-weight: 700;
		padding: 2px 7px;
		border-radius: 4px;
		letter-spacing: 0.5px;
	}
	.name { font-size: 0.85rem; color: #c9d1d9; font-weight: 500; }
	.vs { color: #484f58; font-size: 0.8rem; }
	.score-inline { font-size: 1.1rem; font-weight: 800; color: #e6edf3; padding: 0 0.25rem; }
	.meta { display: flex; gap: 1rem; margin-top: 0.4rem; }
	.meta span { font-size: 0.72rem; color: #484f58; }

	.actions { display: flex; align-items: center; gap: 0.5rem; flex-shrink: 0; }

	.status-badge {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		font-size: 0.72rem;
		font-weight: 700;
		padding: 3px 10px;
		border-radius: 20px;
		white-space: nowrap;
	}
	.status-badge .dot {
		width: 6px; height: 6px;
		background: currentColor;
		border-radius: 50%;
		animation: blink 1s ease-in-out infinite;
	}
	@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }

	.sched { background: rgba(139,148,158,0.1); color: #8b949e; }
	.live  { background: rgba(231,76,60,0.15); color: #ff6b6b; }
	.ht    { background: rgba(241,196,15,0.15); color: #f1c40f; }
	.fin   { background: rgba(46,204,113,0.1); color: #2ecc71; }

	.btn-manage {
		background: #21262d;
		color: #c9d1d9;
		padding: 0.4rem 0.85rem;
		border-radius: 6px;
		font-size: 0.8rem;
		font-weight: 600;
		transition: all 0.15s;
		white-space: nowrap;
	}
	.btn-manage:hover { background: #1e8449; color: #fff; }

	.btn-del {
		background: none;
		border: 1px solid #30363d;
		color: #484f58;
		border-radius: 6px;
		width: 30px;
		height: 30px;
		cursor: pointer;
		font-size: 0.75rem;
		transition: all 0.15s;
	}
	.btn-del:hover { border-color: #e74c3c; color: #e74c3c; }
</style>
