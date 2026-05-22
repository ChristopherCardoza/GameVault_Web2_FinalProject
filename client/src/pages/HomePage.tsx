import { useCallback, useEffect, useState } from "react";

import { apiGet, apiPost, apiPostAction } from "../api/client";
import { mapApiGameToClient, type ApiGameRow } from "../api/games";
import { useAuth } from "../auth/AuthContext";
import AddGameCard from "../components/games/AddGameCard";
import AddGameForm, {
	type AddGameFormValues,
} from "../components/games/AddGameForm";
import GameGrid from "../components/games/GameGrid";
import type { Game } from "../types";

export default function HomePage() {
	const { user, isAuthenticated } = useAuth();

	const [games, setGames] = useState<Game[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [showAddForm, setShowAddForm] = useState(false);
	const [addSubmitting, setAddSubmitting] = useState(false);
	const [addError, setAddError] = useState<string | null>(null);
	const [cartMessage, setCartMessage] = useState<string | null>(null);

	const isAdmin = user?.role === "admin";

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
			const game = games.find((g) => g.id === id);
			const result = await apiPostAction(`/cart/${id}`, {
				quantity: "1",
			});
			if (!result.ok) {
				setCartMessage(null);
				alert(result.message);
				return;
			}
			setCartMessage(
				game
					? `Added ${game.title} to your cart.`
					: "Added to your cart.",
			);
		},
		[isAuthenticated],
	);

	const handleAddGame = async (values: AddGameFormValues) => {
		setAddError(null);
		setAddSubmitting(true);

		const body: Record<string, string> = {
			title: values.title,
			description: values.description,
			price: values.price,
			quantity: values.quantity,
		};
		if (values.genre) body.genre = values.genre;
		if (values.image_url) body.image_url = values.image_url;
		if (values.publisher) body.publisher = values.publisher;

		const result = await apiPost<ApiGameRow>("/games", body);
		setAddSubmitting(false);

		if (!result.ok) {
			setAddError(result.message);
			return;
		}

		setGames((prev) => [...prev, mapApiGameToClient(result.data)]);
		setShowAddForm(false);
	};

	if (loading) return <p>Loading games…</p>;
	if (error) return <p role="alert">{error}</p>;

	return (
		<>
			<h1>Browse games</h1>
			{cartMessage && <p role="status">{cartMessage}</p>}

			{showAddForm && (
				<AddGameForm
					onCancel={() => {
						setShowAddForm(false);
						setAddError(null);
					}}
					onSubmit={handleAddGame}
					submitting={addSubmitting}
					error={addError}
				/>
			)}

			<GameGrid
				games={games}
				emptyMessage="No games in the store yet."
				adminSlot={
					isAdmin && !showAddForm ? (
						<AddGameCard onClick={() => setShowAddForm(true)} />
					) : undefined
				}
				cardProps={{
					showAddToCart: true,
					onAddToCart: handleAddToCart,
				}}
			/>
		</>
	);
}
