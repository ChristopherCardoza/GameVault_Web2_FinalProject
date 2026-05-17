import type { Review } from "../../types";
import ReviewCard from "./ReviewCard";
import styles from "./ReviewList.module.css";

export interface ReviewListProps {
	reviews: Review[];
	emptyMessage?: string;
}

/**
 * Scrollable list of ReviewCards for the game detail page.
 */
export default function ReviewList({
	reviews,
	emptyMessage = "No reviews yet.",
}: ReviewListProps) {
	if (reviews.length === 0) {
		return <p className={styles.empty}>{emptyMessage}</p>;
	}

	return (
		<div className={styles.list}>
			{reviews.map((review) => (
				<ReviewCard key={review.id} review={review} />
			))}
		</div>
	);
}
