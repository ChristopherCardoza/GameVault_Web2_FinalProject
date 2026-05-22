import { useState, type FormEvent } from "react";

import Button from "../ui/Button";
import styles from "./ReviewForm.module.css";

export interface ReviewFormProps {
	onSubmit: (rating: number, comment: string) => void | Promise<void>;
	submitting?: boolean;
	error?: string | null;
}

const RATINGS = [1, 2, 3, 4, 5] as const;

/**
 * Presentational review form — parent calls the API on submit.
 */
export default function ReviewForm({
	onSubmit,
	submitting = false,
	error = null,
}: ReviewFormProps) {
	const [rating, setRating] = useState<number>(5);
	const [comment, setComment] = useState("");

	const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		void onSubmit(rating, comment.trim());
	};

	return (
		<form className={styles.form} onSubmit={handleSubmit}>
			<h3 className={styles.title}>Write a review</h3>

			{error && (
				<p className={styles.error} role="alert">
					{error}
				</p>
			)}

			<div className={styles.field}>
				<span id="rating-label" className={styles.label}>
					Rating
				</span>
				<div
					className={styles.ratingRow}
					role="group"
					aria-labelledby="rating-label"
				>
					{RATINGS.map((value) => (
						<button
							key={value}
							type="button"
							className={
								rating === value
									? `${styles.ratingBtn} ${styles.ratingBtnActive}`
									: styles.ratingBtn
							}
							aria-label={`${value} out of 5 stars`}
							aria-pressed={rating === value}
							disabled={submitting}
							onClick={() => setRating(value)}
						>
							{value}★
						</button>
					))}
				</div>
			</div>

			<p className={styles.field}>
				<label htmlFor="review-comment" className={styles.label}>
					Comment
				</label>
				<textarea
					id="review-comment"
					name="comment"
					className={styles.textarea}
					rows={4}
					value={comment}
					disabled={submitting}
					onChange={(e) => setComment(e.target.value)}
					placeholder="Share your thoughts about this game…"
				/>
			</p>

			<Button type="submit" disabled={submitting}>
				{submitting ? "Submitting…" : "Submit review"}
			</Button>
		</form>
	);
}
