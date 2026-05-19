<script lang="ts">
	import type { LiveMatch } from '$lib/store.server';

	let { data } = $props();

	type TeamInfo = { id: number; name: string; short: string; color: string; bg: string };
	type RichMatch = LiveMatch & { homeTeam: TeamInfo; awayTeam: TeamInfo };

	// SSE raw data; null until first SSE message
	let sseRaw = $state<LiveMatch[] | null>(null);

	// Merge SSE data with team info from data.teams
	const matches = $derived.by((): RichMatch[] => {
		const source: LiveMatch[] = sseRaw ?? (data.matches as LiveMatch[]);
		return source.map(m => ({
			...m,
			homeTeam: data.teams.find((t: TeamInfo) => t.id === m.homeId) ?? { id: m.homeId, name: 'Equipo', short: '?', color: '#fff', bg: '#444' },
			awayTeam: data.teams.find((t: TeamInfo) => t.id === m.awayId) ?? { id: m.awayId, name: 'Equipo', short: '?', color: '#fff', bg: '#444' },
		}));
	});

	let now = $state(Date.now());
	$effect(() => {
		const tick = setInterval(() => { now = Date.now(); }, 1000);
		return () => clearInterval(tick);
	});

	$effect(() => {
		const es = new EventSource('/api/live');
		es.onmessage = (e) => {
			sseRaw = JSON.parse(e.data) as LiveMatch[];
		};
		return () => es.close();
	});

	function getMinute(m: RichMatch): string | null {
		if (m.status !== 'live' || !m.startedAt) return null;
		const elapsed = Math.floor((now - m.startedAt) / 60000);
		const base = m.half === 2 ? 45 : 0;
		const cap  = m.half === 2 ? 90 : 45;
		const min  = base + elapsed + 1;
		return min > cap ? `${cap}+${min - cap}'` : `${min}'`;
	}

	const liveMatches = $derived(matches.filter(m => m.status === 'live' || m.status === 'halftime'));
	const finishedMatches = $derived(matches.filter(m => m.status === 'finished'));
	const scheduledMatches = $derived(matches.filter(m => m.status === 'scheduled'));

	const eventIcon: Record<string, string> = { goal: '⚽', yellow: '🟨', red: '🟥' };
</script>

<svelte:head><title>En Vivo · Club 12</title></svelte:head>

<div class="page-header">
	<h1>
		{#if liveMatches.length > 0}
			<span class="live-indicator"></span>
		{/if}
		En Vivo
	</h1>
	<p>Resultados en tiempo real</p>
</div>

{#if matches.length === 0}
	<div class="empty-state">
		<div class="empty-icon">📺</div>
		<h2>Sin partidos en este momento</h2>
		<p>Cuando haya un partido en vivo, aparecerá aquí automáticamente.</p>
		<a href="/resultados" class="btn-results">Ver resultados anteriores →</a>
	</div>
{:else}
	<!-- LIVE & HALFTIME -->
	{#if liveMatches.length > 0}
		<section class="section">
			<div class="section-title">
				<span class="live-badge">● EN VIVO</span>
			</div>
			<div class="cards-grid">
				{#each liveMatches as m}
					{@const min = getMinute(m)}
					<div class="match-card live">
						<div class="card-header-row">
							<span class="round-label">Jornada {m.round}</span>
							{#if m.status === 'live'}
								<span class="timer">{min ?? '–'}</span>
							{:else}
								<span class="ht-label">Medio Tiempo</span>
							{/if}
						</div>

						<div class="teams-score">
							<div class="side">
								<div class="tbadge" style="background:{m.homeTeam.bg};color:{m.homeTeam.color}">{m.homeTeam.short}</div>
								<span class="tname">{m.homeTeam.name}</span>
							</div>
							<div class="score-box">
								<span class="sn">{m.homeGoals}</span>
								<span class="sd">-</span>
								<span class="sn">{m.awayGoals}</span>
							</div>
							<div class="side right">
								<div class="tbadge" style="background:{m.awayTeam.bg};color:{m.awayTeam.color}">{m.awayTeam.short}</div>
								<span class="tname">{m.awayTeam.name}</span>
							</div>
						</div>

						{#if m.events.length > 0}
							<div class="events-feed">
								{#each [...m.events].reverse().slice(0, 5) as ev}
									{@const evTeam = ev.teamId === m.homeId ? m.homeTeam : m.awayTeam}
									<div class="ev-item">
										<span class="ev-min">{ev.minute}'</span>
										<span>{eventIcon[ev.type]}</span>
										<span class="ev-name">{ev.playerName}</span>
										<span class="ev-t" style="color:{evTeam.bg}">{evTeam.short}</span>
									</div>
								{/each}
							</div>
						{/if}
					</div>
				{/each}
			</div>
		</section>
	{/if}

	<!-- SCHEDULED -->
	{#if scheduledMatches.length > 0}
		<section class="section">
			<div class="section-title"><span>Próximos Partidos</span></div>
			<div class="cards-grid small">
				{#each scheduledMatches as m}
					<div class="match-card sched">
						<div class="card-header-row">
							<span class="round-label">Jornada {m.round}</span>
							<span class="date-label">{new Date(m.date + 'T12:00:00').toLocaleDateString('es', { day: 'numeric', month: 'short' })}</span>
						</div>
						<div class="teams-score compact">
							<div class="tbadge" style="background:{m.homeTeam.bg};color:{m.homeTeam.color}">{m.homeTeam.short}</div>
							<span class="tname sm">{m.homeTeam.name}</span>
							<span class="vs-dot">vs</span>
							<span class="tname sm">{m.awayTeam.name}</span>
							<div class="tbadge" style="background:{m.awayTeam.bg};color:{m.awayTeam.color}">{m.awayTeam.short}</div>
						</div>
					</div>
				{/each}
			</div>
		</section>
	{/if}

	<!-- FINISHED TODAY -->
	{#if finishedMatches.length > 0}
		<section class="section">
			<div class="section-title"><span>Finalizados</span></div>
			<div class="cards-grid small">
				{#each finishedMatches as m}
					<div class="match-card fin">
						<div class="card-header-row">
							<span class="round-label">Jornada {m.round}</span>
							<span class="fin-label">Final</span>
						</div>
						<div class="teams-score">
							<div class="side">
								<div class="tbadge" style="background:{m.homeTeam.bg};color:{m.homeTeam.color}">{m.homeTeam.short}</div>
								<span class="tname">{m.homeTeam.name}</span>
							</div>
							<div class="score-box">
								<span class="sn fin">{m.homeGoals}</span>
								<span class="sd">-</span>
								<span class="sn fin">{m.awayGoals}</span>
							</div>
							<div class="side right">
								<div class="tbadge" style="background:{m.awayTeam.bg};color:{m.awayTeam.color}">{m.awayTeam.short}</div>
								<span class="tname">{m.awayTeam.name}</span>
							</div>
						</div>
					</div>
				{/each}
			</div>
		</section>
	{/if}
{/if}

<style>
	.page-header { margin-bottom: 1.5rem; }
	.page-header h1 {
		font-size: 1.6rem;
		font-weight: 800;
		color: #e6edf3;
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}
	.live-indicator {
		display: inline-block;
		width: 10px; height: 10px;
		background: #ff4444;
		border-radius: 50%;
		animation: pulse 1.2s ease-in-out infinite;
	}
	@keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.7)} }
	.page-header p { font-size: 0.85rem; color: #484f58; margin-top: 0.2rem; }

	.empty-state {
		text-align: center;
		padding: 4rem 1rem;
	}
	.empty-icon { font-size: 3rem; margin-bottom: 1rem; }
	.empty-state h2 { font-size: 1.2rem; color: #c9d1d9; margin-bottom: 0.5rem; }
	.empty-state p { color: #484f58; font-size: 0.9rem; margin-bottom: 1.5rem; }
	.btn-results {
		display: inline-block;
		background: #21262d;
		color: #c9d1d9;
		padding: 0.6rem 1.25rem;
		border-radius: 8px;
		font-size: 0.85rem;
		font-weight: 600;
		transition: all 0.15s;
	}
	.btn-results:hover { background: #2ecc71; color: #fff; }

	.section { margin-bottom: 2rem; }
	.section-title {
		margin-bottom: 0.75rem;
	}
	.live-badge {
		font-size: 0.72rem;
		font-weight: 800;
		color: #ff6b6b;
		background: rgba(231,76,60,0.15);
		padding: 3px 12px;
		border-radius: 20px;
		letter-spacing: 0.5px;
		animation: pulse 1.5s ease-in-out infinite;
	}
	.section-title span:not(.live-badge) {
		font-size: 0.78rem;
		font-weight: 700;
		color: #484f58;
		text-transform: uppercase;
		letter-spacing: 1px;
	}

	.cards-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1rem; }
	.cards-grid.small { grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); }

	.match-card {
		background: #161b22;
		border: 1px solid #21262d;
		border-radius: 12px;
		padding: 1.1rem 1.25rem;
		transition: border-color 0.15s;
	}
	.match-card.live { border-color: #2a6a40; background: linear-gradient(135deg, #0f1f17 0%, #161b22 100%); }
	.match-card.fin { opacity: 0.75; }

	.card-header-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 0.9rem;
	}
	.round-label { font-size: 0.7rem; color: #484f58; }
	.date-label  { font-size: 0.7rem; color: #484f58; }
	.fin-label   { font-size: 0.7rem; color: #2ecc71; font-weight: 700; }
	.ht-label    { font-size: 0.72rem; font-weight: 700; color: #f1c40f; background: rgba(241,196,15,0.12); padding: 2px 8px; border-radius: 10px; }
	.timer {
		font-size: 1rem;
		font-weight: 900;
		color: #f1c40f;
		font-variant-numeric: tabular-nums;
		animation: timer-pulse 1s ease-in-out infinite;
	}
	@keyframes timer-pulse { 0%,100%{opacity:1} 50%{opacity:0.7} }

	.teams-score { display: flex; align-items: center; gap: 0.6rem; }
	.teams-score.compact { gap: 0.5rem; flex-wrap: wrap; }
	.side { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 0.4rem; text-align: center; }

	.tbadge {
		width: 40px; height: 40px;
		border-radius: 8px;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 0.65rem;
		font-weight: 800;
	}
	.tname { font-size: 0.78rem; color: #c9d1d9; text-align: center; }
	.tname.sm { font-size: 0.75rem; }
	.vs-dot { font-size: 0.75rem; color: #484f58; }

	.score-box { display: flex; align-items: center; gap: 0.35rem; flex-shrink: 0; }
	.sn { font-size: 2.2rem; font-weight: 900; color: #e6edf3; font-variant-numeric: tabular-nums; line-height: 1; }
	.sn.fin { color: #8b949e; }
	.sd { font-size: 1.5rem; color: #484f58; font-weight: 300; }

	/* Events feed */
	.events-feed {
		margin-top: 0.9rem;
		padding-top: 0.75rem;
		border-top: 1px solid #21262d;
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}
	.ev-item { display: flex; align-items: center; gap: 0.5rem; font-size: 0.78rem; }
	.ev-min { color: #484f58; min-width: 26px; font-size: 0.7rem; }
	.ev-name { flex: 1; color: #c9d1d9; }
	.ev-t { font-size: 0.65rem; font-weight: 700; }
</style>
