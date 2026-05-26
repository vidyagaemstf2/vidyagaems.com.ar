import type { Cookies } from '@sveltejs/kit';
import { dev } from '$app/environment';
import crypto from 'crypto';
import { env } from '$env/dynamic/private';

export type SessionUser = {
	steamId64: string;
	displayName: string;
	avatarUrl: string;
};

const SESSION_COOKIE = 'vidya_session';
const REDIRECT_COOKIE = 'vidya_redirect';
const SESSION_MAX_AGE = 60 * 60 * 24 * 30;

function sessionSecret(): string {
	const s = env.SESSION_SECRET;
	if (!s) throw new Error('SESSION_SECRET is not set');
	return s;
}

function sign(data: string): string {
	const hmac = crypto.createHmac('sha256', sessionSecret());
	hmac.update(data);
	const sig = hmac.digest('base64url');
	return `${Buffer.from(data).toString('base64url')}.${sig}`;
}

function verify(signed: string): string | null {
	try {
		const [encoded, sig] = signed.split('.');
		if (!encoded || !sig) return null;

		const data = Buffer.from(encoded, 'base64url').toString('utf8');
		const hmac = crypto.createHmac('sha256', sessionSecret());
		hmac.update(data);
		const expected = hmac.digest('base64url');

		const a = Buffer.from(sig);
		const b = Buffer.from(expected);
		if (a.length !== b.length) return null;
		if (!crypto.timingSafeEqual(a, b)) return null;

		return data;
	} catch {
		return null;
	}
}

export function getSession(cookies: Cookies): SessionUser | null {
	const raw = cookies.get(SESSION_COOKIE);
	if (!raw) return null;

	const data = verify(raw);
	if (!data) {
		cookies.delete(SESSION_COOKIE, { path: '/' });
		return null;
	}

	try {
		return JSON.parse(data) as SessionUser;
	} catch {
		return null;
	}
}

export function setSession(cookies: Cookies, user: SessionUser): void {
	cookies.set(SESSION_COOKIE, sign(JSON.stringify(user)), {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: !dev,
		maxAge: SESSION_MAX_AGE
	});
}

export function clearSession(cookies: Cookies): void {
	cookies.delete(SESSION_COOKIE, { path: '/' });
}

export function setRedirectUrl(cookies: Cookies, url: string): void {
	cookies.set(REDIRECT_COOKIE, url, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: !dev,
		maxAge: 600
	});
}

export function getAndClearRedirectUrl(cookies: Cookies): string {
	const url = cookies.get(REDIRECT_COOKIE) || '/sorteos';
	cookies.delete(REDIRECT_COOKIE, { path: '/' });
	return url;
}
