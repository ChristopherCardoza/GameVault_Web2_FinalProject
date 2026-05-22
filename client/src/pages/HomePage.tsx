import { useEffect, useState } from "react";
import GameGrid from "../components/games/GameGrid";
import { apiGet } from "../api/client";
import { mapApiGameToClient, type ApiGameRow } from "../api/games";
import type { Game } from "../types";

export default function HomePage() {
	const [games, setGames] = useState<Game[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		(async () => {
			const result = await apiGet<ApiGameRow[]>("/games");
			setLoading(false);
			if (!result.ok) {
				setError(result.message);
				return;
			}
			setGames(result.data.map(mapApiGameToClient));
		})();
	}, []);

	if (loading) return <p>Loading games…</p>;
	if (error) return <p role="alert">{error}</p>;

	return (
		<>
			<h1>Browse games</h1>
			<GameGrid
				games={games}
				emptyMessage="No games in the store yet."
				cardProps={{
					showAddToCart: true,
					onAddToCart: (id) => alert(`Add to cart: ${id}`), // wire to POST /cart/:id later
				}}
			/>
		</>
	);
}
