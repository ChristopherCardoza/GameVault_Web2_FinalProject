import type { Game, Review } from "../types";

export const placeholderGames: Game[] = [
	{
		id: 1,
		title: "Mario Kart",
		price: 89.99,
		genre: "Racing",
		quantity: 10,
		publisher: "Nintendo",
		releaseDate: "2023-06-01",
		imageUrl: "https://placehold.co/600x400?text=Mario+Kart",
		description:
			"Race friends on iconic tracks with classic Mario Kart action, online multiplayer, and customizable karts.",
	},
	{
		id: 2,
		title: "Subnautica 2",
		price: 39.99,
		genre: "Exploration",
		quantity: 5,
		publisher: "Unknown Worlds",
		releaseDate: "2025-01-15",
		imageUrl: "https://placehold.co/600x400?text=Subnautica+2",
		description:
			"Dive into an alien ocean world. Survive, craft, and uncover the mysteries beneath the waves.",
	},
	{
		id: 3,
		title: "Minecraft",
		price: 19.99,
		genre: "Sandbox",
		quantity: 20,
		publisher: "Mojang",
		releaseDate: "2011-11-18",
		imageUrl: "https://placehold.co/600x400?text=Minecraft",
		description:
			"Build, explore, and survive in infinite procedurally generated worlds alone or with friends.",
	},
];

export const placeholderReviews: Review[] = [
	{
		id: 1,
		userId: 1,
		username: "player_one",
		gameId: 1,
		rating: 5,
		comment: "Best kart racing on the market. Online works great.",
		reviewDate: "2026-04-01T12:00:00Z",
	},
	{
		id: 2,
		userId: 2,
		username: "gamer42",
		gameId: 1,
		rating: 4,
		comment: "Fun with friends; wish there were more tracks at launch.",
		reviewDate: "2026-04-10T18:30:00Z",
	},
	{
		id: 3,
		userId: 3,
		username: "deep_diver",
		gameId: 2,
		rating: 5,
		comment: "Incredible atmosphere. Genuinely scary in the best way.",
		reviewDate: "2026-03-15T09:00:00Z",
	},
	{
		id: 4,
		userId: 4,
		username: "block_builder",
		gameId: 3,
		rating: 5,
		comment: "Timeless. Still playing after all these years.",
		reviewDate: "2026-01-20T14:00:00Z",
	},
	{
		id: 5,
		userId: 5,
		username: "crafter99",
		gameId: 3,
		rating: 4,
		comment: "Mods make it even better on PC.",
		reviewDate: "2026-02-05T11:30:00Z",
	},
];

export function getGameById(id: number): Game | undefined {
	return placeholderGames.find((game) => game.id === id);
}

export function getReviewsByGameId(gameId: number): Review[] {
	return placeholderReviews.filter((review) => review.gameId === gameId);
}
