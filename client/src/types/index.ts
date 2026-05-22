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

export interface Review {
	id: number;
	userId: number;
	username?: string;
	gameId: number;
	rating: number;
	comment?: string;
	reviewDate: string;
}

export interface PurchasedGame {
	game_id: number;
	title: string;
	image_url?: string;
	purchase_date: string;
	purchased_price: number;
}
