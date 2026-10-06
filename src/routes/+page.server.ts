import { getLinks } from '#lib/pocketbase/pocketbase.ts';

export async function load() {
	const links = await getLinks();
	return { links };
}
