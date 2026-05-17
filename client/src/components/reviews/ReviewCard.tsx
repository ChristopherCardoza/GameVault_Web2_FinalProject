import type { Review } from "../../types";
import styles from "./ReviewCard.module.css";

export interface ReviewCardProps {
	review: Review;
	canDelete?: boolean;
	onDelete?: (reviewId: number) => void;
}

function formatDate(iso: string) {
	return new Date(iso).toLocaleDateString(undefined, {
		year: "numeric",
		month: "short",
		day: "numeric",
	});
}

/**
 * Single review in a boxed card (username, rating, text, date).
 */
export default function ReviewCard({ review }: ReviewCardProps) {
	const displayName = review.username ?? `User #${review.userId}`;

	return (
		<article className={styles.card}>
			<header className={styles.header}>
				<strong>{displayName}</strong>
				<span
					className={styles.rating}
					aria-label={`${review.rating} out of 5 stars`}
				>
					{"★".repeat(review.rating)}
					{"☆".repeat(5 - review.rating)}
				</span>
			</header>
			{review.comment && <p className={styles.comment}>{review.comment}</p>}
			<footer className={styles.footer}>
				<time dateTime={review.reviewDate}>{formatDate(review.reviewDate)}</time>
			</footer>
		</article>
	);
}
