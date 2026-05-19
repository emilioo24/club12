import type { RequestHandler } from './$types';
import { getLiveMatches } from '$lib/store.server';
import { addClient, removeClient } from '$lib/sse.server';

export const GET: RequestHandler = () => {
	let ctrl: ReadableStreamDefaultController<string>;

	const stream = new ReadableStream<string>({
		start(c) {
			ctrl = c;
			addClient(c);
			c.enqueue(`data: ${JSON.stringify(getLiveMatches())}\n\n`);
		},
		cancel() {
			removeClient(ctrl);
		},
	});

	return new Response(stream, {
		headers: {
			'Content-Type': 'text/event-stream',
			'Cache-Control': 'no-cache',
			'Connection': 'keep-alive',
			'X-Accel-Buffering': 'no',
		},
	});
};
