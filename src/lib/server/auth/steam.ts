import SteamAuth from 'node-steam-openid';
import { env } from '$env/dynamic/private';

function getDomain(request: Request): string {
	const host = request.headers.get('host') || 'localhost:5173';
	const protocol = host.includes('localhost') ? 'http' : 'https';
	return `${protocol}://${host}`;
}

export function createSteamAuth(request: Request): SteamAuth {
	const domain = getDomain(request);
	return new SteamAuth({
		realm: domain,
		returnUrl: `${domain}/auth/verify`,
		apiKey: env.STEAM_API_KEY ?? ''
	});
}
