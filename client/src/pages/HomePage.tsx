import GameGrid from "../components/games/GameGrid";
import type { Game } from "../types";

const sampleGames: Game[] = [
	{
		id: 1,
		title: "Mario Kart",
		price: 89.99,
		genre: "Racing",
		quantity: 10,
		imageUrl: "https://placehold.co/300x400?text=Game+1",
	},
	{
		id: 2,
		title: "Subnautica 2",
		price: 39.99,
		genre: "Exploration",
		quantity: 5,
		imageUrl: "https://placehold.co/300x400?text=Game+2",
	},
	{
		id: 3,
		title: "Minecraft",
		price: 19.99,
		genre: "Exploration",
		quantity: 20,
		imageUrl: "https://placehold.co/300x400?text=Game+3",
	},
];

export default function HomePage() {
	return (
		<>
			<h1>Browse games</h1>
			<GameGrid
				games={sampleGames}
				cardProps={{
					showAddToCart: true,
					onAddToCart: (id) => alert(`Add to cart: ${id}`),
				}}
			/>
		</>
	);
}
