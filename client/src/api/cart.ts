export interface ApiCartLine {
	id?: number;
	user_id: number;
	game_id: number;
	title?: string;
	price?: number | string;
}

/** Groups duplicate game_id rows into one line with quantity */
export function groupCartLines(lines: ApiCartLine[]) {
	const map = new Map<
		number,
		{ gameId: number; title: string; price: number; quantity: number }
	>();
	for (const row of lines) {
		const price =
			typeof row.price === "string"
				? parseFloat(row.price)
				: (row.price ?? 0);
		const existing = map.get(row.game_id);
		if (existing) {
			existing.quantity += 1;
		} else {
			map.set(row.game_id, {
				gameId: row.game_id,
				title: row.title ?? `Game #${row.game_id}`,
				price,
				quantity: 1,
			});
		}
	}
	return [...map.values()];
}

export function cartLineCount(lines: ApiCartLine[]): number {
	return lines.length; // total copies, for badge
}
