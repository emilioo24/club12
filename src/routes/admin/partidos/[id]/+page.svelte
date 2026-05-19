<script lang="ts">
	import { enhance } from '$app/forms';
	import { invalidateAll } from '$app/navigation';

	let { data } = $props();

	type ActionType = 'goal' | 'yellow' | 'red' | null;
	let actionFor = $state<{ team: 'home' | 'away'; type: ActionType }>({ team: 'home', type: null });
	let playerInput = $state('');

	let now = $state(Date.now());
	$effect(() => {
		const id = setInterval(() => { now = Date.now(); }, 1000);
		return () => clearInterval(id);
	});

	const match = $derived(data.match);

	const minute = $derived.by(() => {
		if (match.status !== 'live' || !match.startedAt) return null;
		const elapsed = Math.floor((now - match.startedAt) / 60000);
		const base = match.half === 2 ? 45 : 0;
		const cap  = match.half === 2 ? 90 : 45;
		const m = base + elapsed + 1;
		return m > cap ? `${cap}+${m - cap}` : `${m}`;
	});

	const minuteNum = $derived.by(() => {
		if (match.status !== 'live' || !match.startedAt) return 1;
		const elapsed = Math.floor((now - match.startedAt) / 60000);
		return match.half === 1 ? elapsed + 1 : 45 + elapsed + 1;
	});

	function teamFor(side: 'home' | 'away') {
		return side === 'home' ? data.homeTeam : data.awayTeam;
	}
	function playersFor(side: 'home' | 'away') {
		return side === 'home' ? data.homePlayers : data.awayPlayers;
	}

	function openAction(team: 'home' | 'away', type: ActionType) {
		actionFor = { team, type };
		playerInput = '';
	}
	function closeAction() { actionFor = { team: 'home', type: null }; }

	function submitEnhance(actionName: string) {
		return () => async ({ update }: { update: () => Promise<void> }) => {
			await update();
			closeAction();
		};
	}

	const eventIcon: Record<string, string> = { goal: '⚽', yellow: '🟨', red: '🟥' };
	const statusLabel: Record<string, string> = {
		scheduled: 'PENDIENTE',
		live: 'EN VIVO',
		halftime: 'MEDIO TIEMPO',
		finished: 'FINALIZADO',
	};
</script>

<svelte:head><title>Control Partido · Admin Club 12</title></svelte:head>

<div class="cpage">
	<div class="top-bar">
		<a href="/admin/partidos" class="back">← Partidos</a>
		<div class="match-meta">
			<span class="round">Jornada {match.round}</span>
			<span class="status-pill status-{match.status}">
				{#if match.status === 'live'}<span class="dot-anim"></span>{/if}
				{statusLabel[match.status]}
			</span>
			{#if minute}
				<span class="timer-big">{minute}'</span>
			{/if}
		</div>
		{#if match.status === 'live'}
			<form method="POST" action="?/addTime" use:enhance>
				<button type="submit" class="btn-sm outline">+1 min extra</button>
			</form>
		{/if}
	</div>

	<!-- SCOREBOARD -->
	<div class="scoreboard">
		<div class="team-col">
			<div class="team-badge" style="background:{data.homeTeam.bg};color:{data.homeTeam.color}">
				{data.homeTeam.short}
			</div>
			<span class="team-name">{data.homeTeam.name}</span>
			<span class="team-sub">Local</span>
		</div>
		<div class="score-center">
			<div class="score-nums">
				<span>{match.homeGoals}</span>
				<span class="dash">-</span>
				<span>{match.awayGoals}</span>
			</div>
			{#if match.status === 'halftime'}
				<span class="period-tag">Medio Tiempo</span>
			{:else if match.status === 'live'}
				<span class="period-tag live">
					{match.half === 1 ? '1er Tiempo' : '2do Tiempo'}
				</span>
			{:else if match.status === 'finished'}
				<span class="period-tag fin">Final</span>
			{/if}
		</div>
		<div class="team-col right">
			<div class="team-badge" style="background:{data.awayTeam.bg};color:{data.awayTeam.color}">
				{data.awayTeam.short}
			</div>
			<span class="team-name">{data.awayTeam.name}</span>
			<span class="team-sub">Visitante</span>
		</div>
	</div>

	<!-- TEAM ACTION BUTTONS -->
	{#if match.status === 'live'}
		<div class="action-grid">
			{#each (['home', 'away'] as const) as side}
				{@const team = teamFor(side)}
				<div class="team-actions" class:right={side === 'away'}>
					<p class="team-actions-label">{team.name}</p>
					<div class="action-btns">
						<button class="action-btn goal" onclick={() => openAction(side, 'goal')}>⚽ Gol</button>
						<button class="action-btn yellow" onclick={() => openAction(side, 'yellow')}>🟨</button>
						<button class="action-btn red"    onclick={() => openAction(side, 'red')}>🟥</button>
					</div>
					<form method="POST" action="?/undoGoal" use:enhance>
						<input type="hidden" name="teamId" value={team.id} />
						<button type="submit" class="btn-sm undo" onclick={(e) => { if (!confirm('¿Deshacer último gol?')) e.preventDefault(); }}>↩ Deshacer gol</button>
					</form>
				</div>
			{/each}
		</div>

		<!-- INLINE ACTION FORM -->
		{#if actionFor.type !== null}
			{@const team = teamFor(actionFor.team)}
			{@const players = playersFor(actionFor.team)}
			{@const actionMap = { goal: 'addGoal', yellow: 'addYellow', red: 'addRed' }}
			<div class="action-panel">
				<div class="action-panel-header">
					<span>{eventIcon[actionFor.type!]} {actionFor.type === 'goal' ? 'Gol' : actionFor.type === 'yellow' ? 'Tarjeta Amarilla' : 'Tarjeta Roja'} — {team.name}</span>
					<button onclick={closeAction} class="close-btn">✕</button>
				</div>
				<form method="POST" action="?/{actionMap[actionFor.type!]}" use:enhance={submitEnhance(actionMap[actionFor.type!])}>
					<input type="hidden" name="teamId" value={team.id} />
					<div class="player-quick">
						{#each players as p}
							<button type="submit" name="playerName" value={p.name} class="player-pill">
								{p.name}
							</button>
						{/each}
					</div>
					<div class="custom-row">
						<input
							name="playerName"
							bind:value={playerInput}
							placeholder="Otro jugador..."
							class="player-input"
						/>
						<button type="submit" class="btn-confirm">✓ Confirmar</button>
					</div>
				</form>
			</div>
		{/if}
	{/if}

	<!-- MATCH CONTROLS -->
	<div class="controls">
		<p class="controls-label">Control del Partido</p>
		<div class="control-btns">
			{#if match.status === 'scheduled'}
				<form method="POST" action="?/startMatch" use:enhance>
					<button type="submit" class="ctrl-btn start">▶ Iniciar Partido</button>
				</form>
			{/if}
			{#if match.status === 'live' && match.half === 1}
				<form method="POST" action="?/halfTime" use:enhance>
					<button type="submit" class="ctrl-btn ht">⏸ Medio Tiempo</button>
				</form>
			{/if}
			{#if match.status === 'halftime'}
				<form method="POST" action="?/startSecond" use:enhance>
					<button type="submit" class="ctrl-btn start">▶ 2do Tiempo</button>
				</form>
			{/if}
			{#if match.status === 'live' && match.half === 2}
				<form method="POST" action="?/endMatch" use:enhance>
					<button type="submit" class="ctrl-btn end" onclick={(e) => { if (!confirm('¿Finalizar partido?')) e.preventDefault(); }}>⏹ Finalizar</button>
				</form>
			{/if}
		</div>
	</div>

	<!-- EVENTS LOG -->
	{#if match.events.length > 0}
		<div class="events">
			<p class="events-label">Eventos del Partido</p>
			<div class="events-list">
				{#each [...match.events].reverse() as ev}
					{@const evTeam = ev.teamId === match.homeId ? data.homeTeam : data.awayTeam}
					<div class="event-row">
						<span class="ev-min">{ev.minute}'</span>
						<span class="ev-icon">{eventIcon[ev.type]}</span>
						<span class="ev-player">{ev.playerName}</span>
						<span class="ev-team" style="color:{evTeam.bg}">{evTeam.short}</span>
					</div>
				{/each}
			</div>
		</div>
	{/if}
</div>

<style>
	.cpage { display: flex; flex-direction: column; gap: 1.25rem; max-width: 700px; margin: 0 auto; }

	/* Top bar */
	.top-bar {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		flex-wrap: wrap;
	}
	.back { font-size: 0.8rem; color: #484f58; transition: color 0.15s; }
	.back:hover { color: #8b949e; }
	.match-meta { display: flex; align-items: center; gap: 0.6rem; flex: 1; flex-wrap: wrap; }
	.round { font-size: 0.78rem; color: #484f58; }
	.status-pill {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		font-size: 0.72rem;
		font-weight: 800;
		padding: 3px 10px;
		border-radius: 20px;
		letter-spacing: 0.5px;
	}
	.status-scheduled { background: rgba(139,148,158,0.1); color: #8b949e; }
	.status-live      { background: rgba(231,76,60,0.15); color: #ff6b6b; }
	.status-halftime  { background: rgba(241,196,15,0.15); color: #f1c40f; }
	.status-finished  { background: rgba(46,204,113,0.1); color: #2ecc71; }
	.dot-anim {
		width: 7px; height: 7px;
		background: currentColor;
		border-radius: 50%;
		animation: blink 1s ease-in-out infinite;
	}
	@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
	.timer-big { font-size: 1.3rem; font-weight: 900; color: #f1c40f; font-variant-numeric: tabular-nums; }

	/* Scoreboard */
	.scoreboard {
		background: linear-gradient(135deg, #1a4731 0%, #0f1f17 100%);
		border: 1px solid #2a6a40;
		border-radius: 14px;
		padding: 2rem 1.5rem;
		display: flex;
		align-items: center;
		gap: 1rem;
	}
	.team-col {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;
		text-align: center;
	}
	.team-badge {
		width: 56px; height: 56px;
		border-radius: 10px;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 0.8rem;
		font-weight: 800;
	}
	.team-name { font-size: 0.85rem; font-weight: 700; color: #e6edf3; }
	.team-sub { font-size: 0.65rem; color: #484f58; }
	.score-center { text-align: center; flex-shrink: 0; }
	.score-nums {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 4rem;
		font-weight: 900;
		color: #e6edf3;
		font-variant-numeric: tabular-nums;
		line-height: 1;
	}
	.dash { color: #484f58; font-weight: 300; }
	.period-tag {
		display: block;
		font-size: 0.7rem;
		color: #484f58;
		margin-top: 0.4rem;
		text-align: center;
		text-transform: uppercase;
		letter-spacing: 1px;
	}
	.period-tag.live { color: #ff6b6b; }
	.period-tag.fin  { color: #2ecc71; }

	/* Action buttons */
	.action-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
	.team-actions { display: flex; flex-direction: column; gap: 0.6rem; }
	.team-actions-label { font-size: 0.72rem; color: #484f58; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
	.action-btns { display: flex; gap: 0.5rem; }
	.action-btn {
		flex: 1;
		padding: 0.7rem 0.5rem;
		border: none;
		border-radius: 8px;
		font-size: 0.85rem;
		font-weight: 700;
		cursor: pointer;
		transition: all 0.15s;
	}
	.action-btn.goal   { background: #1e8449; color: #fff; }
	.action-btn.goal:hover { background: #27ae60; }
	.action-btn.yellow { background: rgba(241,196,15,0.2); color: #f1c40f; border: 1px solid #f1c40f; font-size: 1.1rem; flex: 0 0 44px; }
	.action-btn.red    { background: rgba(231,76,60,0.15); color: #e74c3c; border: 1px solid #e74c3c; font-size: 1.1rem; flex: 0 0 44px; }

	.btn-sm {
		font-size: 0.72rem;
		padding: 0.3rem 0.7rem;
		border-radius: 5px;
		cursor: pointer;
		transition: all 0.15s;
		border: none;
	}
	.btn-sm.outline {
		background: none;
		border: 1px solid #30363d;
		color: #8b949e;
	}
	.btn-sm.outline:hover { border-color: #f1c40f; color: #f1c40f; }
	.btn-sm.undo {
		background: rgba(139,148,158,0.08);
		color: #484f58;
	}
	.btn-sm.undo:hover { color: #e74c3c; }

	/* Action panel */
	.action-panel {
		background: #161b22;
		border: 1px solid #2ecc71;
		border-radius: 10px;
		padding: 1.1rem;
	}
	.action-panel-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 0.9rem;
		font-size: 0.85rem;
		font-weight: 700;
		color: #e6edf3;
	}
	.close-btn {
		background: none;
		border: none;
		color: #484f58;
		cursor: pointer;
		font-size: 1rem;
		padding: 0 0.25rem;
		transition: color 0.15s;
	}
	.close-btn:hover { color: #e74c3c; }
	.player-quick { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.75rem; }
	.player-pill {
		background: #21262d;
		border: 1px solid #30363d;
		color: #c9d1d9;
		border-radius: 20px;
		padding: 0.4rem 0.9rem;
		font-size: 0.8rem;
		cursor: pointer;
		transition: all 0.15s;
	}
	.player-pill:hover { background: #1e8449; border-color: #2ecc71; color: #fff; }
	.custom-row { display: flex; gap: 0.5rem; }
	.player-input {
		flex: 1;
		background: #0d1117;
		border: 1px solid #30363d;
		border-radius: 6px;
		color: #e6edf3;
		padding: 0.55rem 0.75rem;
		font-size: 0.85rem;
	}
	.player-input:focus { outline: none; border-color: #2ecc71; }
	.btn-confirm {
		background: #1e8449;
		color: #fff;
		border: none;
		border-radius: 6px;
		padding: 0.55rem 1rem;
		font-size: 0.85rem;
		font-weight: 700;
		cursor: pointer;
		white-space: nowrap;
	}
	.btn-confirm:hover { background: #27ae60; }

	/* Match controls */
	.controls {
		background: #161b22;
		border: 1px solid #21262d;
		border-radius: 10px;
		padding: 1.1rem;
	}
	.controls-label { font-size: 0.72rem; color: #484f58; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 0.75rem; font-weight: 600; }
	.control-btns { display: flex; gap: 0.75rem; flex-wrap: wrap; }
	.ctrl-btn {
		padding: 0.7rem 1.5rem;
		border: none;
		border-radius: 8px;
		font-size: 0.9rem;
		font-weight: 700;
		cursor: pointer;
		transition: all 0.15s;
	}
	.ctrl-btn.start { background: #1e8449; color: #fff; }
	.ctrl-btn.start:hover { background: #27ae60; }
	.ctrl-btn.ht    { background: rgba(241,196,15,0.15); color: #f1c40f; border: 1px solid #f1c40f; }
	.ctrl-btn.ht:hover { background: rgba(241,196,15,0.25); }
	.ctrl-btn.end   { background: rgba(231,76,60,0.15); color: #e74c3c; border: 1px solid #e74c3c; }
	.ctrl-btn.end:hover { background: rgba(231,76,60,0.25); }

	/* Events */
	.events {
		background: #161b22;
		border: 1px solid #21262d;
		border-radius: 10px;
		padding: 1.1rem;
	}
	.events-label { font-size: 0.72rem; color: #484f58; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 0.75rem; font-weight: 600; }
	.events-list { display: flex; flex-direction: column; gap: 0.4rem; }
	.event-row {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		padding: 0.45rem 0.6rem;
		background: #0d1117;
		border-radius: 6px;
		font-size: 0.82rem;
	}
	.ev-min { color: #484f58; min-width: 28px; font-size: 0.72rem; }
	.ev-icon { font-size: 0.9rem; }
	.ev-player { flex: 1; color: #c9d1d9; }
	.ev-team { font-size: 0.65rem; font-weight: 700; }
</style>
