import type { Game } from "../../types";
import GameCard, { type GameCardProps } from "./GameCard";
import styles from "./GameGrid.module.css";

export interface GameGridProps {
	games: Game[];
	emptyMessage?: string;
	/** Props applied to every GameCard (e.g. showAddToCart, onAddToCart). */
	cardProps?: Omit<GameCardProps, "game">;
}

/**
 * Responsive grid of GameCards. Used on home, purchased games, and admin lists.
 */
export default function GameGrid({
	games,
	emptyMessage = "No games found.",
	cardProps,
}: GameGridProps) {
	if (games.length === 0) {
		return <p className={styles.empty}>{emptyMessage}</p>;
	}

	return (
		<section className={styles.grid} aria-label="Games">
			{games.map((game) => (
				<GameCard key={game.id} game={game} {...cardProps} />
			))}
		</section>
	);
}
