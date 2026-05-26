import type { PageServerLoad } from './$types';
import {
	fetchOverviewStats,
	fetchTopDonors,
	fetchTopWinners,
	fetchPlayerStats
} from '$lib/server/bot-api';

export const load: PageServerLoad = async ({ locals, url }) => {
	const error = url.searchParams.get('error');

	const [overview, topDonors, topWinners] = await Promise.all([
		fetchOverviewStats().catch(() => null),
		fetchTopDonors().catch(() => null),
		fetchTopWinners().catch(() => null)
	]);

	let playerStats = null;
	if (locals.user) {
		playerStats = await fetchPlayerStats(locals.user.steamId64).catch(() => null);
	}

	return {
		user: locals.user,
		overview,
		topDonors,
		topWinners,
		playerStats,
		error
	};
};
