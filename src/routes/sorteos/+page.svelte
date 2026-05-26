<script lang="ts">
	import type { PageData } from './$types';
	import Footer from '$lib/components/Footer.svelte';
	import { pageScroll } from '$lib/state/pageScroll.svelte';

	function formatMetal(value: number): string {
		if (value >= 1000) {
			return value.toLocaleString('es-AR') + ' ref';
		}
		return value.toFixed(2) + ' ref';
	}

	function formatDate(dateStr: string | null | undefined): string {
		if (!dateStr) return '—';
		return new Date(dateStr).toLocaleDateString('es-AR', {
			day: 'numeric',
			month: 'long',
			year: 'numeric'
		});
	}

	function getRankColor(index: number): string {
		if (index === 0) return 'text-yellow-400';
		if (index === 1) return 'text-gray-300';
		if (index === 2) return 'text-amber-600';
		return 'text-offwhite/60';
	}

	let { data }: { data: PageData } = $props();

	let activeTab = $state<'delivered' | 'pending' | 'cancelled'>('delivered');

	const overviewStats = $derived(
		data.overview
			? [
					{
						label: 'Premios Entregados',
						value: data.overview.totalDelivered.toLocaleString('es-AR')
					},
					{ label: 'Donadores', value: data.overview.totalDonors.toLocaleString('es-AR') },
					{
						label: 'Premios en Pool',
						value: data.overview.prizePoolSize.toLocaleString('es-AR')
					},
					{ label: 'Valor Total', value: formatMetal(data.overview.totalValueMetal) }
				]
			: null
	);

	const TABS: { id: 'delivered' | 'pending' | 'cancelled'; label: string }[] = [
		{ id: 'delivered', label: 'Recibidos' },
		{ id: 'pending', label: 'Pendientes' },
		{ id: 'cancelled', label: 'Expirados' }
	];

	$effect(() => {
		function onScroll() {
			const mid = window.scrollY + window.innerHeight / 2;
			const sections = document.querySelectorAll<HTMLElement>('[data-bg]');
			for (const section of Array.from(sections).reverse()) {
				if (section.offsetTop <= mid) {
					pageScroll.bgColor = section.dataset.bg ?? '#082c4c';
					break;
				}
			}
		}
		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();
		return () => window.removeEventListener('scroll', onScroll);
	});

	$effect(() => {
		const els = document.querySelectorAll('.reveal');
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						entry.target.classList.add('visible');
						observer.unobserve(entry.target);
					}
				}
			},
			{ threshold: 0.1 }
		);
		els.forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	});
</script>

<!-- Hero -->
<section class="relative py-32 px-4" data-bg="#082c4c">
	<div class="container mx-auto">
		<h1 class="reveal reveal-d1">SORTEOS</h1>
		<p class="reveal reveal-d2 font-body text-lg tracking-[2px]" style="color: rgba(241,245,247,0.7)">
			Estadísticas e historial de sorteos
		</p>
		{#if data.error === 'steam_unavailable' || data.error === 'auth_failed'}
			<p class="mt-6 font-body text-sm text-red">
				{data.error === 'steam_unavailable'
					? 'El servicio de Steam no está disponible en este momento.'
					: 'Error de autenticación. Por favor, intentá de nuevo.'}
			</p>
		{/if}
	</div>
</section>

<!-- Overview stats -->
<section class="py-20 px-4" data-bg="#082c4c">
	<div class="container mx-auto">
		{#if overviewStats}
			<div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
				{#each overviewStats as stat, i (stat.label)}
					<div
						class="reveal bg-navy border border-sky/20 p-8 text-center"
						class:reveal-d1={i === 1}
						class:reveal-d2={i === 2}
						class:reveal-d3={i === 3}
					>
						<p
							class="font-display text-sky"
							style="font-size: clamp(36px, 5vw, 64px); line-height: 1"
						>
							{stat.value}
						</p>
						<p class="font-body mt-3 text-sm tracking-[2px]" style="color: rgba(241,245,247,0.7)">
							{stat.label}
						</p>
					</div>
				{/each}
			</div>
		{:else}
			<p class="font-body text-sm" style="color: rgba(241,245,247,0.5)">
				No se pudieron cargar las estadísticas.
			</p>
		{/if}
	</div>
</section>

<!-- Top Donors -->
<section class="py-20 px-4" data-bg="#082c4c">
	<div class="container mx-auto">
		<h2>TOP DONADORES</h2>
		{#if data.topDonors && data.topDonors.length > 0}
			<ol class="space-y-3">
				{#each data.topDonors.slice(0, 10) as donor, i (donor.donorSteamId)}
					<li class="reveal flex items-center gap-4 border border-offwhite/10 px-6 py-4">
						<span class="font-display w-8 shrink-0 text-2xl {getRankColor(i)}">#{i + 1}</span>
						<span class="font-body flex-1 truncate text-offwhite">
							{donor.donorName ?? 'Donador anónimo'}
						</span>
						<span class="font-body shrink-0 bg-sky/10 px-3 py-1 text-xs tracking-[1px] text-sky">
							{donor.itemCount}
							{donor.itemCount === 1 ? 'ítem' : 'ítems'}
						</span>
						<span class="font-body shrink-0 text-sm" style="color: rgba(241,245,247,0.6)">
							{formatMetal(donor.totalValueMetal)}
						</span>
					</li>
				{/each}
			</ol>
		{:else}
			<p class="font-body text-sm" style="color: rgba(241,245,247,0.5)">
				Aún no hay donadores registrados.
			</p>
		{/if}
	</div>
</section>

<!-- Top Winners -->
<section class="py-20 px-4" data-bg="#082c4c">
	<div class="container mx-auto">
		<h2>TOP GANADORES</h2>
		{#if data.topWinners && data.topWinners.length > 0}
			<ol class="space-y-3">
				{#each data.topWinners as winner, i (winner.winnerSteamId)}
					<li class="reveal flex items-center gap-4 border border-offwhite/10 px-6 py-4">
						<span class="font-display w-8 shrink-0 text-2xl {getRankColor(i)}">#{i + 1}</span>
						<a
							href="https://steamcommunity.com/profiles/{winner.winnerSteamId}"
							target="_blank"
							rel="noopener noreferrer"
							class="font-body flex-1 truncate text-offwhite transition-colors hover:text-sky"
						>
							{winner.winnerName}
						</a>
						<span class="font-body shrink-0 bg-sky/10 px-3 py-1 text-xs tracking-[1px] text-sky">
							{winner.prizeCount}
							{winner.prizeCount === 1 ? 'premio' : 'premios'}
						</span>
					</li>
				{/each}
			</ol>
		{:else}
			<p class="font-body text-sm" style="color: rgba(241,245,247,0.5)">
				Aún no hay ganadores registrados.
			</p>
		{/if}
	</div>
</section>

<!-- Tu Estado -->
<section class="py-20 px-4" data-bg="#25b5e9">
	<div class="container mx-auto">
		<h2 style="color: #082c4c">TU ESTADO</h2>

		{#if !data.user}
			<div class="reveal py-16 text-center">
				<p class="font-body mb-8 text-lg" style="color: rgba(8,44,76,0.8)">
					Ingresá con Steam para ver tu historial de premios
				</p>
				<a
					href="/auth/login?redirect=/sorteos"
					class="btn-cta"
					style="color: #082c4c; border-color: rgba(8,44,76,0.4);"
				>
					<span class="inline-flex items-center gap-3">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="20"
							height="20"
							viewBox="0 0 24 24"
							fill="currentColor"
							aria-hidden="true"
						>
							<path
								d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.607 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.455 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.252 0-2.265-1.014-2.265-2.265z"
							/>
						</svg>
						INGRESAR CON STEAM
					</span>
				</a>
			</div>
		{:else}
			<div class="reveal mb-10 flex items-center gap-4">
				<img
					src={data.user.avatarUrl}
					alt={data.user.displayName}
					class="h-14 w-14 rounded-full border-2 border-navy/20"
				/>
				<div>
					<p class="font-body text-lg font-semibold leading-tight text-navy">
						{data.user.displayName}
					</p>
					<a
						href="/auth/logout"
						class="font-body text-xs tracking-[1px] transition-colors"
						style="color: rgba(8,44,76,0.6)"
					>
						Cerrar sesión
					</a>
				</div>
			</div>

			{#if data.playerStats === null}
				<p class="font-body text-sm" style="color: rgba(8,44,76,0.7)">
					No se pudo cargar tu historial. Intentá de nuevo más tarde.
				</p>
			{:else}
				<div class="mb-6 flex gap-0 border-b border-navy/20">
					{#each TABS as tab (tab.id)}
						{@const count =
							tab.id === 'delivered'
								? data.playerStats.delivered.length
								: tab.id === 'pending'
									? data.playerStats.pending.length
									: data.playerStats.cancelled.length}
						<button
							type="button"
							class="-mb-px cursor-pointer border-b-2 px-6 py-3 font-body text-sm tracking-[2px] transition-colors"
							class:border-navy={activeTab === tab.id}
							class:text-navy={activeTab === tab.id}
							class:border-transparent={activeTab !== tab.id}
							onclick={() => (activeTab = tab.id)}
							style={activeTab !== tab.id ? 'color: rgba(8,44,76,0.5)' : ''}
						>
							{tab.label}
							{#if count > 0}
								<span
									class="ml-2 rounded-full px-2 py-0.5 text-xs text-navy"
									style="background: rgba(8,44,76,0.1)"
								>
									{count}
								</span>
							{/if}
						</button>
					{/each}
				</div>

				{#if activeTab === 'delivered'}
					{#if data.playerStats.delivered.length === 0}
						<p class="font-body text-sm" style="color: rgba(8,44,76,0.6)">
							Aún no recibiste ningún premio.
						</p>
					{:else}
						<ul class="space-y-2">
							{#each data.playerStats.delivered as item (item.assetId)}
								<li
									class="flex items-center justify-between border border-navy/10 px-5 py-3"
								>
									<span class="font-body text-sm text-navy">{item.itemName}</span>
									<span class="font-body text-xs" style="color: rgba(8,44,76,0.5)">
										{formatDate(item.deliveredAt)}
									</span>
								</li>
							{/each}
						</ul>
					{/if}
				{:else if activeTab === 'pending'}
					{#if data.playerStats.pending.length === 0}
						<p class="font-body text-sm" style="color: rgba(8,44,76,0.6)">
							No tenés premios pendientes.
						</p>
					{:else}
						<ul class="space-y-2">
							{#each data.playerStats.pending as item (item.assetId)}
								<li
									class="flex items-center justify-between border border-navy/10 px-5 py-3"
								>
									<span class="font-body text-sm text-navy">{item.itemName}</span>
									<span class="font-body text-xs" style="color: rgba(8,44,76,0.5)">
										{item.expiresAt ? `Expira: ${formatDate(item.expiresAt)}` : 'Sin fecha de expiración'}
									</span>
								</li>
							{/each}
						</ul>
					{/if}
				{:else}
					{#if data.playerStats.cancelled.length === 0}
						<p class="font-body text-sm" style="color: rgba(8,44,76,0.6)">
							No tenés premios expirados.
						</p>
					{:else}
						<ul class="space-y-2">
							{#each data.playerStats.cancelled as item (item.assetId)}
								<li
									class="flex items-center justify-between border border-navy/10 px-5 py-3"
								>
									<span class="font-body text-sm text-navy">{item.itemName}</span>
									<span class="font-body text-xs" style="color: rgba(8,44,76,0.5)">
										{formatDate(item.createdAt)}
									</span>
								</li>
							{/each}
						</ul>
					{/if}
				{/if}
			{/if}
		{/if}
	</div>
</section>

<Footer />
