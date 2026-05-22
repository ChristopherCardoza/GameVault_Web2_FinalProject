import { useEffect, useState, useCallback } from "react";
import GameGrid from "../components/games/GameGrid";
import { apiGet } from "../api/client";
import { mapApiGameToClient, type ApiGameRow } from "../api/games";
import type { Game } from "../types";
import { useAuth } from "../auth/AuthContext";
import { apiPostAction } from "../api/client";

export default function HomePage() {
	const { isAuthenticated } = useAuth();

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

	const handleAddToCart = useCallback(
		async (id: number) => {
			if (!isAuthenticated) {
				alert("Please log in to add items to your cart.");
				return;
			}
			const result = await apiPostAction(`/cart/${id}`, {
				quantity: "1",
			});
			if (!result.ok) {
				alert(result.message);
			}
			// optional: refresh cart count in nav (Step 6 in App.tsx)
		},
		[isAuthenticated],
	);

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
					onAddToCart: handleAddToCart,
				}}
			/>
		</>
	);
}
