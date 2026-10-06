import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	POCKETBASE_URL: {
		// Only needed while prerendering
		static: true,
		description: 'Base URL of the Pocketbase instance that holds the links'
	}
});
