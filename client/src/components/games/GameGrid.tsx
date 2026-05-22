import type { Game } from "../../types";
import GameCard, { type GameCardProps } from "./GameCard";
import styles from "./GameGrid.module.css";
import type { ReactNode } from "react";

export interface GameGridProps {
	games: Game[];
	emptyMessage?: string;
	cardProps?: Omit<GameCardProps, "game">;
	adminSlot?: ReactNode;
}

/**
 * Responsive grid of GameCards. Used on home, purchased games, and admin lists.
 */
export default function GameGrid({
	games,
	emptyMessage = "No games found.",
	cardProps,
	adminSlot,
}: GameGridProps) {
	if (games.length === 0 && !adminSlot) {
		return <p className={styles.empty}>{emptyMessage}</p>;
	}

	return (
		<section className={styles.grid} aria-label="Games">
			{adminSlot}
			{games.map((game) => (
				<GameCard key={game.id} game={game} {...cardProps} />
			))}
		</section>
	);
}
