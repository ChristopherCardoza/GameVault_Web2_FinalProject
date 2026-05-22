import styles from "./AddGameCard.module.css";

export interface AddGameCardProps {
	onClick: () => void;
}

/**
 * Admin “add game” tile for GameGrid. Presentational — parent opens the form / calls the API.
 */
export default function AddGameCard({ onClick }: AddGameCardProps) {
	return (
		<button
			type="button"
			className={styles.card}
			onClick={onClick}
			aria-label="Add game"
		>
			<div className={styles.plusArea} aria-hidden="true">
				<span className={styles.plus}>+</span>
			</div>
			<div className={styles.body}>
				<span className={styles.label}>Add game</span>
			</div>
		</button>
	);
}
