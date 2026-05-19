<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import { page } from '$app/stores';

	let { children, data } = $props();
	let menuOpen = $state(false);

	const nav = [
		{ href: '/', label: 'Inicio' },
		{ href: '/en-vivo', label: 'En Vivo', live: true },
		{ href: '/tabla', label: 'Tabla' },
		{ href: '/resultados', label: 'Resultados' },
		{ href: '/jugadores', label: 'Jugadores' },
	];
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Club 12 | Liga Aficionados</title>
</svelte:head>

<header>
	<div class="header-inner">
		<a href="/" class="brand">
			<span class="ball">⚽</span>
			<span class="brand-text">
				<span class="brand-main">Club 12</span>
				<span class="brand-sub">La Vuelta</span>
			</span>
		</a>
		<nav class="desktop-nav">
			{#each nav as item}
				<a href={item.href} class:active={$page.url.pathname === item.href}>
					{item.label}
					{#if item.live && data.liveCount > 0}
						<span class="live-dot"></span>
					{/if}
				</a>
			{/each}
		</nav>
		<button class="burger" onclick={() => menuOpen = !menuOpen} aria-label="Menú">
			<span></span><span></span><span></span>
		</button>
	</div>
	{#if menuOpen}
		<nav class="mobile-nav">
			{#each nav as item}
				<a href={item.href} class:active={$page.url.pathname === item.href} onclick={() => menuOpen = false}>
					{item.label}
					{#if item.live && data.liveCount > 0}
						<span class="live-dot"></span>
					{/if}
				</a>
			{/each}
		</nav>
	{/if}
</header>

<main>
	{@render children()}
</main>

<footer>
	<div class="footer-inner">
		<p>⚽ Club 12 · Liga de Aficionados · Temporada 2026</p>
		<a href="/admin" class="admin-link">Panel Admin</a>
	</div>
</footer>

<style>
	:global(*, *::before, *::after) { box-sizing: border-box; margin: 0; padding: 0; }
	:global(body) {
		font-family: 'Segoe UI', system-ui, sans-serif;
		background: #0d1117;
		color: #e6edf3;
		min-height: 100vh;
	}
	:global(a) { text-decoration: none; }

	header {
		background: #161b22;
		border-bottom: 2px solid #1e8449;
		position: sticky;
		top: 0;
		z-index: 100;
	}
	.header-inner {
		max-width: 1100px;
		margin: 0 auto;
		padding: 0 1.5rem;
		height: 64px;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
	.brand { display: flex; align-items: center; gap: 0.6rem; color: inherit; }
	.ball { font-size: 1.8rem; }
	.brand-text { display: flex; flex-direction: column; line-height: 1.1; }
	.brand-main { font-size: 1.1rem; font-weight: 800; color: #2ecc71; letter-spacing: 0.5px; }
	.brand-sub { font-size: 0.65rem; color: #8b949e; text-transform: uppercase; letter-spacing: 1px; }

	.desktop-nav { display: flex; gap: 0.25rem; }
	.desktop-nav a {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.45rem 1rem;
		border-radius: 6px;
		color: #c9d1d9;
		font-size: 0.9rem;
		font-weight: 500;
		transition: all 0.15s;
	}
	.desktop-nav a:hover { background: #21262d; color: #fff; }
	.desktop-nav a.active { background: #1e8449; color: #fff; }

	.live-dot {
		display: inline-block;
		width: 7px; height: 7px;
		background: #ff4444;
		border-radius: 50%;
		animation: pulse 1.2s ease-in-out infinite;
	}
	@keyframes pulse {
		0%, 100% { opacity: 1; transform: scale(1); }
		50% { opacity: 0.5; transform: scale(0.75); }
	}

	.burger {
		display: none;
		flex-direction: column;
		gap: 5px;
		background: none;
		border: none;
		cursor: pointer;
		padding: 4px;
	}
	.burger span { display: block; width: 24px; height: 2px; background: #c9d1d9; border-radius: 2px; }

	.mobile-nav { display: flex; flex-direction: column; background: #161b22; border-top: 1px solid #21262d; }
	.mobile-nav a {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.9rem 1.5rem;
		color: #c9d1d9;
		font-size: 0.95rem;
		border-bottom: 1px solid #21262d;
	}
	.mobile-nav a:hover, .mobile-nav a.active { background: #1e8449; color: #fff; }

	main { max-width: 1100px; margin: 0 auto; padding: 2rem 1.5rem; }

	footer {
		border-top: 1px solid #21262d;
		margin-top: 3rem;
		padding: 1.25rem 1.5rem;
	}
	.footer-inner {
		max-width: 1100px;
		margin: 0 auto;
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	footer p { color: #484f58; font-size: 0.8rem; }
	.admin-link { font-size: 0.75rem; color: #30363d; transition: color 0.15s; }
	.admin-link:hover { color: #484f58; }

	@media (max-width: 640px) {
		.desktop-nav { display: none; }
		.burger { display: flex; }
	}
</style>
