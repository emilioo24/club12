<script lang="ts">
	import { page } from '$app/stores';
	let { children, data } = $props();

	const navItems = [
		{ href: '/admin/partidos', label: '🗓 Partidos' },
	];
</script>

<div class="admin-shell">
	<header>
		<div class="hinner">
			<a href="/admin/partidos" class="brand">⚽ <span>Club 12 Admin</span></a>
			<nav>
				{#each navItems as n}
					<a href={n.href} class:active={$page.url.pathname.startsWith(n.href)}>{n.label}</a>
				{/each}
				<a href="/" class="ext">← Ver sitio</a>
			</nav>
			{#if data.session}
				<div class="user-info">
					<span class="uname">{data.session.username}</span>
					<form method="POST" action="/admin/logout">
						<button type="submit">Salir</button>
					</form>
				</div>
			{/if}
		</div>
	</header>

	<main>
		{@render children()}
	</main>
</div>

<style>
	:global(*, *::before, *::after) { box-sizing: border-box; margin: 0; padding: 0; }
	:global(body) {
		font-family: 'Segoe UI', system-ui, sans-serif;
		background: #0d1117;
		color: #e6edf3;
		min-height: 100vh;
	}
	:global(a) { text-decoration: none; }

	.admin-shell { min-height: 100vh; }

	header {
		background: #161b22;
		border-bottom: 2px solid #1e8449;
		position: sticky;
		top: 0;
		z-index: 100;
	}
	.hinner {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0 1.5rem;
		height: 60px;
		display: flex;
		align-items: center;
		gap: 1.5rem;
	}
	.brand {
		color: #2ecc71;
		font-weight: 800;
		font-size: 1rem;
		white-space: nowrap;
		display: flex;
		align-items: center;
		gap: 0.4rem;
	}

	nav { display: flex; gap: 0.25rem; flex: 1; }
	nav a {
		padding: 0.4rem 0.85rem;
		border-radius: 6px;
		color: #8b949e;
		font-size: 0.85rem;
		font-weight: 500;
		transition: all 0.15s;
	}
	nav a:hover { background: #21262d; color: #e6edf3; }
	nav a.active { background: #1e8449; color: #fff; }
	nav a.ext { color: #484f58; font-size: 0.8rem; }
	nav a.ext:hover { color: #8b949e; background: none; }

	.user-info {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-left: auto;
	}
	.uname { font-size: 0.8rem; color: #484f58; }
	.user-info form button {
		background: none;
		border: 1px solid #30363d;
		color: #8b949e;
		border-radius: 5px;
		padding: 0.3rem 0.7rem;
		font-size: 0.75rem;
		cursor: pointer;
		transition: all 0.15s;
	}
	.user-info form button:hover { border-color: #e74c3c; color: #e74c3c; }

	main {
		max-width: 1200px;
		margin: 0 auto;
		padding: 2rem 1.5rem;
	}

	@media (max-width: 600px) {
		.brand span { display: none; }
		.uname { display: none; }
	}
</style>
