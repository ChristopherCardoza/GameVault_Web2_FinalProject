import GameGrid from "../components/games/GameGrid";
import { placeholderGames } from "../data/placeholders";

export default function HomePage() {
	return (
		<>
			<h1>Browse games</h1>
			<GameGrid
				games={placeholderGames}
				cardProps={{
					showAddToCart: true,
					onAddToCart: (id) => alert(`Add to cart: ${id}`),
				}}
			/>
		</>
	);
}
