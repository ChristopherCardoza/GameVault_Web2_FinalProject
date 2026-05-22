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
<<<<<<< HEAD

export interface PurchasedGame {
	game_id: number;
	title: string;
	image_url?: string;
	purchase_date: string;
	purchased_price: number;
}
=======
>>>>>>> 66783ebc08ca70c62884703d6c1fe97a59c779ad
