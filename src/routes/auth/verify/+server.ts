import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { createSteamAuth } from '$lib/server/auth/steam';
import { setSession, getAndClearRedirectUrl } from '$lib/server/session';

export const GET: RequestHandler = async ({ cookies, request }) => {
	try {
		const steam = createSteamAuth(request);
		const user = await steam.authenticate(request);
		const { steamid, personaname, avatarfull } = user._json;

		setSession(cookies, {
			steamId64: steamid,
			displayName: personaname,
			avatarUrl: avatarfull
		});

		throw redirect(302, getAndClearRedirectUrl(cookies));
	} catch (err) {
		if (err && typeof err === 'object' && ('status' in err || 'location' in err)) {
			throw err;
		}
		console.error('Steam authentication error:', err);
		throw redirect(302, '/sorteos?error=auth_failed');
	}
};
