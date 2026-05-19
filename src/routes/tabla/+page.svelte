<script lang="ts">
	import { teams, standings, getTeam } from '$lib/data';
</script>

<svelte:head><title>Tabla de Posiciones · Club 12</title></svelte:head>

<div class="page-header">
	<h1>Tabla de Posiciones</h1>
	<p>Temporada 2026 — Jornada 10 de 14</p>
</div>

<div class="card">
	<div class="legend">
		<span class="leg champion">Campeón</span>
		<span class="leg playoffs">Playoffs</span>
		<span class="leg relegation">Descenso</span>
	</div>
	<div class="table-wrap">
		<table>
			<thead>
				<tr>
					<th class="c">#</th>
					<th class="l">Equipo</th>
					<th title="Partidos Jugados">PJ</th>
					<th title="Partidos Ganados">PG</th>
					<th title="Partidos Empatados">PE</th>
					<th title="Partidos Perdidos">PP</th>
					<th title="Goles a Favor">GF</th>
					<th title="Goles en Contra">GC</th>
					<th title="Diferencia de Goles">DG</th>
					<th title="Puntos">Pts</th>
				</tr>
			</thead>
			<tbody>
				{#each standings as s, i}
					{@const team = getTeam(s.teamId)}
					{@const dg = s.gf - s.gc}
					<tr class:zone-champion={i === 0} class:zone-playoff={i >= 1 && i <= 2} class:zone-relegation={i >= standings.length - 2}>
						<td class="pos-col">
							{#if i === 0}<span class="medal gold">1</span>
							{:else if i === 1}<span class="medal silver">2</span>
							{:else if i === 2}<span class="medal bronze">3</span>
							{:else}<span class="pos-n">{s.pos}</span>{/if}
						</td>
						<td class="team-col">
							<span class="color-dot" style="background:{team.bg}"></span>
							<span class="team-full">{team.name}</span>
							<span class="team-short">{team.short}</span>
						</td>
						<td>{s.pj}</td>
						<td>{s.pg}</td>
						<td>{s.pe}</td>
						<td>{s.pp}</td>
						<td>{s.gf}</td>
						<td>{s.gc}</td>
						<td class:dg-pos={dg > 0} class:dg-neg={dg < 0}>{dg > 0 ? '+' : ''}{dg}</td>
						<td class="pts-col">{s.pts}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>

	<div class="zones-legend">
		<div class="zone-item"><span class="zone-dot zone-champion"></span> Campeón directo</div>
		<div class="zone-item"><span class="zone-dot zone-playoff"></span> Zona playoffs</div>
		<div class="zone-item"><span class="zone-dot zone-relegation"></span> Zona descenso</div>
	</div>
</div>

<style>
	.page-header { margin-bottom: 1.5rem; }
	.page-header h1 { font-size: 1.6rem; font-weight: 800; color: #e6edf3; }
	.page-header p { font-size: 0.85rem; color: #484f58; margin-top: 0.25rem; }

	.card {
		background: #161b22;
		border: 1px solid #21262d;
		border-radius: 10px;
		padding: 1.25rem;
	}

	.legend {
		display: flex;
		gap: 1rem;
		margin-bottom: 1rem;
		flex-wrap: wrap;
	}
	.leg {
		font-size: 0.72rem;
		padding: 3px 10px;
		border-radius: 20px;
		font-weight: 600;
	}
	.leg.champion { background: rgba(46, 204, 113, 0.15); color: #2ecc71; border: 1px solid #2ecc71; }
	.leg.playoffs { background: rgba(52, 152, 219, 0.15); color: #3498db; border: 1px solid #3498db; }
	.leg.relegation { background: rgba(231, 76, 60, 0.15); color: #e74c3c; border: 1px solid #e74c3c; }

	.table-wrap { overflow-x: auto; }

	table { width: 100%; border-collapse: collapse; font-size: 0.87rem; }
	thead th {
		color: #484f58;
		font-size: 0.72rem;
		text-transform: uppercase;
		letter-spacing: 0.5px;
		padding: 0.5rem 0.6rem;
		text-align: center;
		border-bottom: 1px solid #21262d;
	}
	th.l { text-align: left; }

	tbody tr {
		border-bottom: 1px solid #1a1f28;
		transition: background 0.12s;
	}
	tbody tr:hover { background: #1c2128; }
	tbody tr:last-child { border-bottom: none; }

	td { padding: 0.65rem 0.6rem; text-align: center; color: #c9d1d9; }

	.zone-champion { border-left: 3px solid #2ecc71; }
	.zone-playoff { border-left: 3px solid #3498db; }
	.zone-relegation { border-left: 3px solid #e74c3c; }

	.pos-col { min-width: 40px; }
	.medal {
		display: inline-flex;
		width: 24px; height: 24px;
		border-radius: 50%;
		align-items: center;
		justify-content: center;
		font-size: 0.72rem;
		font-weight: 800;
	}
	.gold { background: #b8860b; color: #fff; }
	.silver { background: #6e6e6e; color: #fff; }
	.bronze { background: #8b4513; color: #fff; }
	.pos-n { color: #484f58; }

	.team-col { text-align: left !important; display: flex; align-items: center; gap: 0.6rem; min-width: 180px; }
	.color-dot { width: 12px; height: 12px; border-radius: 50%; flex-shrink: 0; }
	.team-full { color: #e6edf3; font-weight: 500; }
	.team-short { display: none; color: #e6edf3; font-weight: 500; }

	.dg-pos { color: #2ecc71 !important; font-weight: 600; }
	.dg-neg { color: #e74c3c !important; font-weight: 600; }

	.pts-col { font-weight: 800; color: #2ecc71 !important; font-size: 1rem; }

	.zones-legend {
		display: flex;
		gap: 1.5rem;
		margin-top: 1rem;
		padding-top: 1rem;
		border-top: 1px solid #21262d;
		flex-wrap: wrap;
	}
	.zone-item { display: flex; align-items: center; gap: 0.5rem; font-size: 0.75rem; color: #484f58; }
	.zone-dot { display: inline-block; width: 10px; height: 10px; border-radius: 2px; }
	.zone-dot.zone-champion { background: #2ecc71; }
	.zone-dot.zone-playoff { background: #3498db; }
	.zone-dot.zone-relegation { background: #e74c3c; }

	@media (max-width: 600px) {
		.team-full { display: none; }
		.team-short { display: block; }
		.team-col { min-width: 80px; }
	}
</style>
