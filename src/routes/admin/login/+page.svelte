<script lang="ts">
	import { enhance } from '$app/forms';
	let { form } = $props();
</script>

<svelte:head><title>Login · Admin Club 12</title></svelte:head>

<div class="login-wrap">
	<div class="login-card">
		<div class="logo">
			<span class="ball">⚽</span>
			<div>
				<p class="brand">Club 12</p>
				<p class="sub">Panel de Administración</p>
			</div>
		</div>

		{#if form?.error}
			<div class="alert">{form.error}</div>
		{/if}

		<form method="POST" use:enhance>
			<label>
				Usuario
				<input name="username" value={form?.username ?? ''} autocomplete="username" required />
			</label>
			<label>
				Contraseña
				<input type="password" name="password" autocomplete="current-password" required />
			</label>
			<button type="submit">Ingresar →</button>
		</form>

		<p class="hint">admin / club12admin &nbsp;·&nbsp; arbitro / arbitro123</p>
	</div>
</div>

<style>
	:global(body) { background: #0d1117; }
	.login-wrap {
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1.5rem;
	}
	.login-card {
		background: #161b22;
		border: 1px solid #21262d;
		border-radius: 12px;
		padding: 2.5rem 2rem;
		width: 100%;
		max-width: 380px;
	}
	.logo {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 2rem;
	}
	.ball { font-size: 2.5rem; }
	.brand { font-size: 1.3rem; font-weight: 800; color: #2ecc71; }
	.sub { font-size: 0.75rem; color: #484f58; }

	.alert {
		background: rgba(231, 76, 60, 0.15);
		border: 1px solid #e74c3c;
		color: #e74c3c;
		border-radius: 6px;
		padding: 0.6rem 0.9rem;
		font-size: 0.85rem;
		margin-bottom: 1rem;
	}

	form { display: flex; flex-direction: column; gap: 1rem; }
	label {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		font-size: 0.8rem;
		color: #8b949e;
		font-weight: 500;
	}
	input {
		background: #0d1117;
		border: 1px solid #30363d;
		border-radius: 6px;
		color: #e6edf3;
		font-size: 0.95rem;
		padding: 0.6rem 0.75rem;
		transition: border-color 0.15s;
		width: 100%;
	}
	input:focus { outline: none; border-color: #2ecc71; }

	button[type=submit] {
		margin-top: 0.5rem;
		background: #1e8449;
		color: #fff;
		border: none;
		border-radius: 8px;
		padding: 0.75rem;
		font-size: 0.95rem;
		font-weight: 700;
		cursor: pointer;
		transition: background 0.15s;
	}
	button[type=submit]:hover { background: #27ae60; }

	.hint { font-size: 0.7rem; color: #30363d; text-align: center; margin-top: 1.5rem; }
</style>
