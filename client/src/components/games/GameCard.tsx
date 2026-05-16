import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import type { Game } from "../../types";
import Button from "../ui/Button";
import styles from "./GameCard.module.css";

export interface GameCardProps {
	game: Game;
	footer?: ReactNode;
	showAddToCart?: boolean;
	onAddToCart?: (gameId: number) => void;
}

/**
 * Single game tile for grids (home, purchased library, admin list).
 * Presentational — parent/page handles cart API calls.
 */
export default function GameCard({
	game,
	footer,
	showAddToCart = false,
	onAddToCart,
}: GameCardProps) {
	return (
		<article className={styles.card}>
			<Link to={`/games/${game.id}`} className={styles.imageLink}>
				<img
					src={game.imageUrl ?? "https://placehold.co/300x400?text=No+Image"}
					alt=""
					className={styles.image}
				/>
			</Link>
			<div className={styles.body}>
				<h2 className={styles.title}>
					<Link to={`/games/${game.id}`}>{game.title}</Link>
				</h2>
				{game.genre && <p className={styles.meta}>{game.genre}</p>}
				<p className={styles.price}>${game.price.toFixed(2)}</p>
				{showAddToCart && onAddToCart && (
					<Button type="button" onClick={() => onAddToCart(game.id)}>
						Add to cart
					</Button>
				)}
				{footer}
			</div>
		</article>
	);
}
