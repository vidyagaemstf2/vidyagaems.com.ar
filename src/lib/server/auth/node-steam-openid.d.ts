declare module 'node-steam-openid' {
	export default class SteamAuth {
		constructor(options: { realm: string; returnUrl: string; apiKey: string });
		getRedirectUrl(): Promise<string>;
		authenticate(request: Request): Promise<{
			steamid: string;
			username: string;
			name: string;
			profile: string;
			avatar: {
				small: string;
				medium: string;
				large: string;
			};
			_json: {
				steamid: string;
				personaname: string;
				avatarfull: string;
			};
		}>;
	}
}
