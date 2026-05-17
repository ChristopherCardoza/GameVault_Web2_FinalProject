import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Button from "../components/ui/Button";
import QuantitySelector from "../components/games/QuantitySelector";
import ReviewList from "../components/reviews/ReviewList";
import { getGameById, getReviewsByGameId } from "../data/placeholders";
import styles from "./GameDetailPage.module.css";

/**
 * Game detail view with embedded scrollable reviews at the bottom.
 */
export default function GameDetailPage() {
	const { id } = useParams<{ id: string }>();
	const gameId = Number(id);

	const [quantity, setQuantity] = useState(1);

	const game = Number.isFinite(gameId) ? getGameById(gameId) : undefined;
	const reviews = Number.isFinite(gameId) ? getReviewsByGameId(gameId) : [];

	if (!id || !Number.isFinite(gameId)) {
		return (
			<div className={styles.message}>
				<p>Invalid game link.</p>
				<Link to="/">Back to browse</Link>
			</div>
		);
	}

	if (!game) {
		return (
			<div className={styles.message}>
				<p>Game not found.</p>
				<Link to="/">Back to browse</Link>
			</div>
		);
	}

	const stock = game.quantity;
	const maxQuantity = Math.max(1, Math.min(stock, 99));

	const handleAddToCart = () => {
		// TODO: POST /cart/:id with session when API is wired
		alert(`Added ${quantity} × ${game.title} to cart (game id: ${game.id})`);
	};

	return (
		<div className={styles.page}>
			<Link to="/" className={styles.back}>
				← Back to games
			</Link>

			<div className={styles.layout}>
				<div className={styles.media}>
					<img
						src={game.imageUrl ?? "https://placehold.co/600x400?text=No+Image"}
						alt=""
						className={styles.image}
					/>
				</div>

				<div className={styles.info}>
					<h1 className={styles.title}>{game.title}</h1>

					<p className={styles.price}>${game.price.toFixed(2)}</p>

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
								<dd>{new Date(game.releaseDate).toLocaleDateString()}</dd>
							</>
						)}
						<dt>In stock</dt>
						<dd>{stock > 0 ? stock : "Out of stock"}</dd>
					</dl>

					{game.description && (
						<section className={styles.description}>
							<h2 className={styles.sectionTitle}>Description</h2>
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
							onClick={handleAddToCart}
							disabled={stock <= 0}
						>
							Add to cart
						</Button>
					</div>
				</div>
			</div>

			<section
				id="reviews"
				className={styles.reviewsSection}
				aria-labelledby="reviews-heading"
			>
				<h2 id="reviews-heading" className={styles.sectionTitle}>
					Reviews ({reviews.length})
				</h2>
				<ReviewList reviews={reviews} />
			</section>
		</div>
	);
}
