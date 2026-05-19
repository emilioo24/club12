<script lang="ts">
	import { enhance } from '$app/forms';
	let { data, form } = $props();
</script>

<svelte:head><title>Nuevo Partido · Admin Club 12</title></svelte:head>

<div class="page-header">
	<a href="/admin/partidos" class="back">← Volver</a>
	<h1>Nuevo Partido</h1>
</div>

<div class="card">
	{#if form?.error}
		<div class="alert">{form.error}</div>
	{/if}

	<form method="POST" use:enhance>
		<div class="field-row">
			<label>
				Jornada
				<input type="number" name="round" min="1" max="30" placeholder="10" required />
			</label>
			<label>
				Fecha
				<input type="date" name="date" required />
			</label>
		</div>

		<div class="field-row">
			<label>
				Equipo Local
				<select name="homeId" required>
					<option value="">Seleccionar...</option>
					{#each data.teams as t}
						<option value={t.id}>{t.name}</option>
					{/each}
				</select>
			</label>
			<label>
				Equipo Visitante
				<select name="awayId" required>
					<option value="">Seleccionar...</option>
					{#each data.teams as t}
						<option value={t.id}>{t.name}</option>
					{/each}
				</select>
			</label>
		</div>

		<button type="submit" class="btn-submit">Crear Partido →</button>
	</form>
</div>

<style>
	.page-header { margin-bottom: 1.5rem; }
	.back { font-size: 0.8rem; color: #484f58; display: block; margin-bottom: 0.5rem; transition: color 0.15s; }
	.back:hover { color: #8b949e; }
	h1 { font-size: 1.5rem; font-weight: 800; color: #e6edf3; }

	.card {
		background: #161b22;
		border: 1px solid #21262d;
		border-radius: 10px;
		padding: 1.75rem;
		max-width: 600px;
	}
	.alert {
		background: rgba(231,76,60,0.12);
		border: 1px solid #e74c3c;
		color: #e74c3c;
		border-radius: 6px;
		padding: 0.6rem 0.9rem;
		font-size: 0.85rem;
		margin-bottom: 1.25rem;
	}
	form { display: flex; flex-direction: column; gap: 1.25rem; }
	.field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
	label {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		font-size: 0.8rem;
		color: #8b949e;
		font-weight: 500;
	}
	input, select {
		background: #0d1117;
		border: 1px solid #30363d;
		border-radius: 6px;
		color: #e6edf3;
		font-size: 0.9rem;
		padding: 0.6rem 0.75rem;
		width: 100%;
		transition: border-color 0.15s;
	}
	input:focus, select:focus { outline: none; border-color: #2ecc71; }
	select option { background: #0d1117; }

	.btn-submit {
		background: #1e8449;
		color: #fff;
		border: none;
		border-radius: 8px;
		padding: 0.75rem 1.5rem;
		font-size: 0.95rem;
		font-weight: 700;
		cursor: pointer;
		transition: background 0.15s;
		align-self: flex-start;
	}
	.btn-submit:hover { background: #27ae60; }

	@media (max-width: 500px) { .field-row { grid-template-columns: 1fr; } }
</style>
