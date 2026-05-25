<script lang="ts">
	let { open = $bindable(false) }: { open: boolean } = $props();
</script>

<svelte:window onkeydown={(e) => { if (e.key === 'Escape') open = false; }} />

{#if open}
	<div
		class="fixed inset-0 z-[100] flex flex-col bg-navy overflow-y-auto"
		role="dialog"
		aria-modal="true"
		aria-label="Menú de navegación"
	>
		<a
			href="/bans/index.php?p=servers"
			class="flex flex-1 items-center justify-center py-16 bg-red group"
		>
			<div class="text-center">
				<p class="text-offwhite/60 text-sm tracking-[3px] font-body mb-3">Vidya Gaems</p>
				<h2 class="!text-offwhite !mb-0">SERVERS</h2>
			</div>
		</a>

		<a
			href="https://steamcommunity.com/groups/VidyaTF2#members"
			target="_blank"
			rel="noopener noreferrer"
			class="flex flex-1 items-center justify-center py-16 bg-offwhite group"
		>
			<div class="text-center">
				<p class="text-navy/60 text-sm tracking-[3px] font-body mb-3">Vidya Gaems</p>
				<h2 class="!text-navy !mb-0">STAFF</h2>
			</div>
		</a>

		<a
			href="/bans"
			target="_blank"
			rel="noopener noreferrer"
			class="flex flex-1 items-center justify-center py-16 bg-sky group"
		>
			<div class="text-center">
				<p class="text-offwhite/60 text-sm tracking-[3px] font-body mb-3">Vidya Gaems</p>
				<h2 class="!text-offwhite !mb-0">SOURCEBANS</h2>
			</div>
		</a>

		<div class="bg-navy py-6 px-4">
			<div class="max-w-lg mx-auto flex items-center justify-between">
				<button
					onclick={() => (open = false)}
					class="flex items-center gap-2 text-offwhite text-xs tracking-[2px] font-body hover:opacity-60 transition-opacity"
				>
					<img src="/images/icons/ic_close_white_24px.svg" alt="" class="w-5 h-5" />
					CERRAR
				</button>
				<a
					href="/vip"
					class="text-offwhite text-xs tracking-[2px] font-body hover:opacity-60 transition-opacity"
					onclick={() => (open = false)}
				>
					PEDIDO DE VIP
				</a>
				<a
					href="https://discord.com/invite/UyAafRG"
					target="_blank"
					rel="noopener noreferrer"
					class="text-offwhite text-xs tracking-[2px] font-body hover:opacity-60 transition-opacity"
					onclick={() => (open = false)}
				>
					CONTACTO
				</a>
			</div>
		</div>
	</div>
{/if}
