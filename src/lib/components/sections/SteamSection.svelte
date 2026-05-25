<script lang="ts">
	let statueOffset = $state(0);

	function parallaxScroll(node: HTMLElement) {
		function update() {
			const rect = node.getBoundingClientRect();
			statueOffset = rect.top * 0.12;
		}
		window.addEventListener('scroll', update, { passive: true });
		update();
		return () => window.removeEventListener('scroll', update);
	}
</script>

<section
	{@attach parallaxScroll}
	id="steam-section"
	class="relative min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-offwhite"
	data-bg="#f1f5f7"
>
	<div class="hidden lg:block relative overflow-hidden" aria-hidden="true">
		<div
			class="absolute inset-x-0 bottom-0 flex justify-center items-end h-[110%]"
			style:transform="translateY({statueOffset}px)"
		>
			<img
				src="/images/statues/statue_2_white.png"
				alt=""
				class="h-full w-auto object-contain object-bottom"
			/>
		</div>
	</div>

	<div class="flex flex-col justify-center px-8 md:px-16 py-32 lg:py-0 relative z-10">
		<h2 class="reveal reveal-d1 !text-navy">COMUNIDAD EN<br />STEAM</h2>
		<p class="reveal reveal-d2 text-xl font-body mb-8 text-navy/80">
			Somos la comunidad con la mayor cantidad de servidores y crecimiento en TF2 en los ultimos
			años en Argentina, síguenos y entérate de novedades y mucho más!
		</p>
		<div class="reveal reveal-d3">
			<a
				href="https://steamcommunity.com/groups/VidyaTF2"
				target="_blank"
				rel="noopener noreferrer"
				class="btn-cta btn-cta-blue"
			>
				CLICK AQUI PARA IR →
			</a>
		</div>
	</div>
</section>
