import { useCallback, useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import {
	apiGet,
	apiPostAction,
	apiPost,
	apiDelete,
	apiPut,
} from "../api/client";
import { mapApiGameToClient, type ApiGameRow } from "../api/games";
import { useAuth } from "../auth/AuthContext";
import QuantitySelector from "../components/games/QuantitySelector";
import ReviewList from "../components/reviews/ReviewList";
import Button from "../components/ui/Button";
import type { Game } from "../types";
import styles from "./GameDetailPage.module.css";
import { mapApiReviewToClient, type ApiReviewRow } from "../api/review";
import type { Review, PurchasedGame } from "../types";
import ReviewForm from "../components/reviews/ReviewForm";
import AddGameForm, {
	type AddGameFormValues,
} from "../components/games/AddGameForm";

function gameToFormValues(game: Game): AddGameFormValues {
	return {
		title: game.title,
		description: game.description ?? "",
		price: String(game.price),
		quantity: String(game.quantity),
		...(game.genre ? { genre: game.genre } : {}),
		...(game.imageUrl ? { image_url: game.imageUrl } : {}),
		...(game.publisher ? { publisher: game.publisher } : {}),
	};
}

/**
 * Game detail view with embedded scrollable reviews at the bottom.
 */
export default function GameDetailPage() {
	const { id } = useParams<{ id: string }>();
	const gameId = Number(id);
	const { isAuthenticated, user } = useAuth();

	const [game, setGame] = useState<Game | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [quantity, setQuantity] = useState(1);

	const [reviews, setReviews] = useState<Review[]>([]);
	const [ownsGame, setOwnsGame] = useState(false);
	const [reviewSubmitting, setReviewSubmitting] = useState(false);
	const [reviewError, setReviewError] = useState<string | null>(null);

	const navigate = useNavigate();
	const isAdmin = user?.role === "admin";

	const [showEditForm, setShowEditForm] = useState(false);
	const [editSubmitting, setEditSubmitting] = useState(false);
	const [editError, setEditError] = useState<string | null>(null);

	const loadReviews = useCallback(async () => {
		if (!Number.isFinite(gameId)) return;
		const result = await apiGet<ApiReviewRow[]>(`/games/${gameId}/reviews`);
		if (result.ok) {
			setReviews(result.data.map(mapApiReviewToClient));
		}
	}, [gameId]);

	useEffect(() => {
		if (!id || !Number.isFinite(gameId)) {
			setLoading(false);
			return;
		}
		setLoading(true);
		setError(null);
		setGame(null);
		(async () => {
			const result = await apiGet<ApiGameRow>(`/games/${gameId}`);
			setLoading(false);
			if (!result.ok) {
				setError(result.message);
				return;
			}
			setGame(mapApiGameToClient(result.data));
		})();
	}, [id, gameId]);

	useEffect(() => {
		if (!Number.isFinite(gameId)) return;
		void loadReviews();
	}, [gameId, loadReviews]);

	useEffect(() => {
		if (!isAuthenticated || !Number.isFinite(gameId)) {
			setOwnsGame(false);
			return;
		}
		(async () => {
			const result = await apiGet<PurchasedGame[]>("/profile/purchases");
			if (result.ok) {
				setOwnsGame(result.data.some((p) => p.game_id === gameId));
			} else {
				setOwnsGame(false);
			}
		})();
	}, [isAuthenticated, gameId]);

	const handleAddToCart = useCallback(async () => {
		if (!game) return;
		if (!isAuthenticated) {
			alert("Please log in to add items to your cart.");
			return;
		}
		const result = await apiPostAction(`/cart/${game.id}`, {
			quantity: String(quantity),
		});
		if (!result.ok) {
			alert(result.message);
			return;
		}
		alert(`Added ${quantity} × ${game.title} to cart.`);
	}, [game, isAuthenticated, quantity]);

	const handleDeleteGame = async () => {
		if (!game) return;
		if (!window.confirm(`Delete "${game.title}"? This cannot be undone.`)) {
			return;
		}
		const result = await apiDelete(`/games/${game.id}`);
		if (!result.ok) {
			alert(result.message);
			return;
		}
		navigate("/", { replace: true });
	};

	const handleEditGame = async (values: AddGameFormValues) => {
		if (!game) return;
		setEditError(null);
		setEditSubmitting(true);
		const body: Record<string, string> = {
			title: values.title,
			description: values.description,
			price: values.price,
			quantity: values.quantity,
		};
		if (values.genre) body.genre = values.genre;
		if (values.image_url) body.image_url = values.image_url;
		if (values.publisher) body.publisher = values.publisher;
		const result = await apiPut<ApiGameRow>(`/games/${game.id}`, body);
		setEditSubmitting(false);
		if (!result.ok) {
			setEditError(result.message);
			return;
		}
		setGame(mapApiGameToClient(result.data));
		setShowEditForm(false);
	};

	if (!id || !Number.isFinite(gameId)) {
		return (
			<div className={styles.message}>
				<p>Invalid game link.</p>
				<Link to="/">Back to browse</Link>
			</div>
		);
	}

	if (loading) {
		return (
			<div className={styles.message}>
				<p>Loading game…</p>
			</div>
		);
	}
	if (error || !game) {
		return (
			<div className={styles.message}>
				<p>{error ?? "Game not found."}</p>
				<Link to="/">Back to browse</Link>
			</div>
		);
	}

	const alreadyReviewed =
		isAuthenticated &&
		user != null &&
		reviews.some((r) => r.userId === user.id);
	const canWriteReview = isAuthenticated && ownsGame && !alreadyReviewed;

	const stock = game.quantity;
	const maxQuantity = Math.max(1, Math.min(stock, 99));

	return (
		<div className={styles.page}>
			<Link to="/" className={styles.back}>
				← Back to games
			</Link>

			{isAdmin && showEditForm && (
				<AddGameForm
					heading="Edit game"
					submitLabel="Save changes"
					initialValues={gameToFormValues(game)}
					onCancel={() => {
						setShowEditForm(false);
						setEditError(null);
					}}
					onSubmit={handleEditGame}
					submitting={editSubmitting}
					error={editError}
				/>
			)}

			{!(isAdmin && showEditForm) && (
				<>
					<div className={styles.layout}>
						<div className={styles.media}>
							<img
								src={
									game.imageUrl ??
									"https://placehold.co/600x400?text=No+Image"
								}
								alt=""
								className={styles.image}
							/>
						</div>

						<div className={styles.info}>
							<h1 className={styles.title}>{game.title}</h1>

							<p className={styles.price}>
								${game.price.toFixed(2)}
							</p>

							<dl className={styles.meta}>
								{game.genre && (
									<>
										<dt>Genre</dt>
										<dd>{game.genre}</dd>
									</>
								)}
								{game.publisher && (
									<>
										<dt>Publisher</dt>
										<dd>{game.publisher}</dd>
									</>
								)}
								{game.releaseDate && (
									<>
										<dt>Release</dt>
										<dd>
											{new Date(
												game.releaseDate,
											).toLocaleDateString()}
										</dd>
									</>
								)}
								<dt>In stock</dt>
								<dd>{stock > 0 ? stock : "Out of stock"}</dd>
							</dl>

							{game.description && (
								<section className={styles.description}>
									<h2 className={styles.sectionTitle}>
										Description
									</h2>
									<p>{game.description}</p>
								</section>
							)}

							<div className={styles.actions}>
								<QuantitySelector
									value={Math.min(quantity, maxQuantity)}
									min={1}
									max={maxQuantity}
									onChange={setQuantity}
								/>

								<Button
									type="button"
									onClick={() => {
										void handleAddToCart();
									}}
									disabled={stock <= 0}
								>
									Add to cart
								</Button>

								{isAdmin && !showEditForm && (
									<Button
										type="button"
										variant="success"
										onClick={() => setShowEditForm(true)}
									>
										Edit game
									</Button>
								)}

								{isAdmin && (
									<Button
										type="button"
										variant="danger"
										onClick={() => void handleDeleteGame()}
									>
										Delete game
									</Button>
								)}
							</div>
						</div>
					</div>

					<section
						id="reviews"
						className={styles.reviewsSection}
						aria-labelledby="reviews-heading"
					>
						<h2
							id="reviews-heading"
							className={styles.sectionTitle}
						>
							Reviews ({reviews.length})
						</h2>
						{canWriteReview && (
							<ReviewForm
								submitting={reviewSubmitting}
								error={reviewError}
								onSubmit={async (rating, comment) => {
									setReviewError(null);
									setReviewSubmitting(true);
									const result = await apiPost<ApiReviewRow>(
										`/games/${gameId}/reviews`,
										{ rating: String(rating), comment },
									);
									setReviewSubmitting(false);
									if (!result.ok) {
										setReviewError(result.message);
										return;
									}
									await loadReviews();
								}}
							/>
						)}

						{isAuthenticated && ownsGame && alreadyReviewed && (
							<p>You have already reviewed this game.</p>
						)}

						{isAuthenticated && !ownsGame && (
							<p>Purchase this game to leave a review.</p>
						)}

						{!isAuthenticated && (
							<p>
								<Link to="/login">Log in</Link> to leave a
								review after purchase.
							</p>
						)}

						<ReviewList reviews={reviews} />
					</section>
				</>
			)}
		</div>
	);
}
