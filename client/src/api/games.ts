import type { Game } from "../types";

/** Raw game object from GET /games */
export interface ApiGameRow {
	id: number;
	title: string;
	description?: string;
	price: number | string;
	release_date?: string;
	genre?: string;
	quantity: number;
	publisher?: string;
	image_url?: string;
}

export function mapApiGameToClient(row: ApiGameRow): Game {
	return {
		id: row.id,
		title: row.title,
		description: row.description,
		price:
			typeof row.price === "string" ? parseFloat(row.price) : row.price,
		releaseDate: row.release_date,
		genre: row.genre,
		quantity: row.quantity,
		publisher: row.publisher,
		imageUrl: row.image_url,
	};
}
