import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { createSteamAuth } from '$lib/server/auth/steam';
import { setRedirectUrl } from '$lib/server/session';

export const GET: RequestHandler = async ({ cookies, url, request }) => {
	const referer = url.searchParams.get('redirect') || '/sorteos';
	setRedirectUrl(cookies, referer);

	const steam = createSteamAuth(request);

	let redirectUrl: string;
	try {
		redirectUrl = await steam.getRedirectUrl();
	} catch (err) {
		console.error('Steam OpenID discovery failed:', err);
		throw redirect(302, '/sorteos?error=steam_unavailable');
	}

	throw redirect(302, redirectUrl);
};
