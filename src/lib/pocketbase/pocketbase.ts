import { POCKETBASE_URL } from '$app/env/private';
import PocketBase from 'pocketbase';
import type { LinksRecord, TypedPocketBase } from './types';

const client = new PocketBase(POCKETBASE_URL) as TypedPocketBase;
client.autoCancellation(false);

async function getCollection(collection: string) {
	return await client.collection(collection).getFullList({
		sort: 'order',
		filter: 'is_public = true'
	});
}

function getLastUpdated(collection: LinksRecord[]): Date {
	return new Date(
		Math.max(...collection.map(({ updated }) => new Date(updated || new Date()).getTime()))
	);
}

export async function getLinks() {
	const links = await getCollection('links');
	const updated = getLastUpdated(links);
	const links_grouped = Object.groupBy(links, ({ section }) => section);
	return { links_grouped, updated };
}
