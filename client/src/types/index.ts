/** Matches games table / API payload (camelCase). */
export interface Game {
	id: number;
	title: string;
	description?: string;
	price: number;
	releaseDate?: string;
	genre?: string;
	quantity: number;
	publisher?: string;
	imageUrl?: string;
}
