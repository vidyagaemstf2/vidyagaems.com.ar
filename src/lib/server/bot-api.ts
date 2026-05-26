import { env } from '$env/dynamic/private';

function botFetch(path: string): Promise<Response> {
	return fetch(`${env.BOT_API_URL}${path}`, {
		headers: { Authorization: `Bearer ${env.BOT_API_SECRET}` }
	});
}

export type OverviewStats = {
	totalDelivered: number;
	totalDonors: number;
	prizePoolSize: number;
	totalValueMetal: number;
};

export type TopDonorRow = {
	donorSteamId: string;
	donorName: string | null;
	itemCount: number;
	totalValueMetal: number;
};

export type TopWinnerRow = {
	winnerSteamId: string;
	winnerName: string;
	prizeCount: number;
};

export type PlayerDelivery = {
	assetId: string;
	itemName: string;
	createdAt: string;
	deliveredAt: string | null;
	expiresAt: string | null;
};

export type PlayerStats = {
	delivered: PlayerDelivery[];
	pending: PlayerDelivery[];
	cancelled: PlayerDelivery[];
};

export async function fetchOverviewStats(): Promise<OverviewStats> {
	const res = await botFetch('/stats/overview');
	if (!res.ok) throw new Error(`/stats/overview ${res.status}`);
	return res.json() as Promise<OverviewStats>;
}

export async function fetchTopDonors(): Promise<TopDonorRow[]> {
	const res = await botFetch('/stats/top-donors');
	if (!res.ok) throw new Error(`/stats/top-donors ${res.status}`);
	return res.json() as Promise<TopDonorRow[]>;
}

export async function fetchTopWinners(): Promise<TopWinnerRow[]> {
	const res = await botFetch('/stats/top-winners');
	if (!res.ok) throw new Error(`/stats/top-winners ${res.status}`);
	return res.json() as Promise<TopWinnerRow[]>;
}

export async function fetchPlayerStats(steamId64: string): Promise<PlayerStats> {
	const res = await botFetch(`/stats/player/${encodeURIComponent(steamId64)}`);
	if (!res.ok) throw new Error(`/stats/player/${steamId64} ${res.status}`);
	return res.json() as Promise<PlayerStats>;
}
