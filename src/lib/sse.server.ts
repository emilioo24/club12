type Ctrl = ReadableStreamDefaultController<string>;
const clients = new Set<Ctrl>();

export const addClient = (c: Ctrl) => clients.add(c);
export const removeClient = (c: Ctrl) => clients.delete(c);
export const broadcast = (data: unknown) => {
	const msg = `data: ${JSON.stringify(data)}\n\n`;
	for (const c of [...clients]) {
		try { c.enqueue(msg); }
		catch { clients.delete(c); }
	}
};
