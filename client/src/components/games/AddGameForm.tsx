import { useState, type FormEvent } from "react";

import Button from "../ui/Button";
import styles from "./AddGameForm.module.css";

/** Values ready for apiPost("/games", body) — all strings, snake_case where needed. */
export interface AddGameFormValues {
	title: string;
	description: string;
	price: string;
	quantity: string;
	genre?: string;
	image_url?: string;
	publisher?: string;
}

export interface AddGameFormProps {
	onSubmit: (values: AddGameFormValues) => void | Promise<void>;
	onCancel?: () => void;
	submitting?: boolean;
	error?: string | null;
}

/**
 * Presentational create-game form — parent calls POST /games on submit.
 */
export default function AddGameForm({
	onSubmit,
	onCancel,
	submitting = false,
	error = null,
}: AddGameFormProps) {
	const [title, setTitle] = useState("");
	const [description, setDescription] = useState("");
	const [price, setPrice] = useState("");
	const [quantity, setQuantity] = useState("");
	const [genre, setGenre] = useState("");
	const [imageUrl, setImageUrl] = useState("");
	const [publisher, setPublisher] = useState("");

	const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		const values: AddGameFormValues = {
			title: title.trim(),
			description: description.trim(),
			price: price.trim(),
			quantity: quantity.trim(),
		};

		const genreTrim = genre.trim();
		const imageTrim = imageUrl.trim();
		const publisherTrim = publisher.trim();
		if (genreTrim) values.genre = genreTrim;
		if (imageTrim) values.image_url = imageTrim;
		if (publisherTrim) values.publisher = publisherTrim;

		void onSubmit(values);
	};

	return (
		<form className={styles.form} onSubmit={handleSubmit}>
			<h3 className={styles.heading}>Add a new game</h3>

			{error && (
				<p className={styles.error} role="alert">
					{error}
				</p>
			)}

			<p className={styles.field}>
				<label htmlFor="game-title" className={styles.label}>
					Title <span className={styles.required}>(required)</span>
				</label>
				<input
					id="game-title"
					name="title"
					className={styles.input}
					value={title}
					required
					disabled={submitting}
					onChange={(e) => setTitle(e.target.value)}
				/>
			</p>

			<p className={styles.field}>
				<label htmlFor="game-description" className={styles.label}>
					Description{" "}
					<span className={styles.required}>(required)</span>
				</label>
				<textarea
					id="game-description"
					name="description"
					className={styles.textarea}
					rows={4}
					value={description}
					required
					disabled={submitting}
					onChange={(e) => setDescription(e.target.value)}
				/>
			</p>

			<p className={styles.field}>
				<label htmlFor="game-price" className={styles.label}>
					Price <span className={styles.required}>(required)</span>
				</label>
				<input
					id="game-price"
					name="price"
					type="text"
					inputMode="decimal"
					className={styles.input}
					value={price}
					required
					disabled={submitting}
					placeholder="49.99"
					onChange={(e) => setPrice(e.target.value)}
				/>
			</p>

			<p className={styles.field}>
				<label htmlFor="game-quantity" className={styles.label}>
					Quantity <span className={styles.required}>(required)</span>
				</label>
				<input
					id="game-quantity"
					name="quantity"
					type="text"
					inputMode="numeric"
					className={styles.input}
					value={quantity}
					required
					disabled={submitting}
					placeholder="10"
					onChange={(e) => setQuantity(e.target.value)}
				/>
			</p>

			<p className={styles.field}>
				<label htmlFor="game-genre" className={styles.label}>
					Genre
				</label>
				<input
					id="game-genre"
					name="genre"
					className={styles.input}
					value={genre}
					disabled={submitting}
					onChange={(e) => setGenre(e.target.value)}
				/>
			</p>

			<p className={styles.field}>
				<label htmlFor="game-image-url" className={styles.label}>
					Image URL
				</label>
				<input
					id="game-image-url"
					name="image_url"
					type="url"
					className={styles.input}
					value={imageUrl}
					disabled={submitting}
					placeholder="https://…"
					onChange={(e) => setImageUrl(e.target.value)}
				/>
			</p>

			<p className={styles.field}>
				<label htmlFor="game-publisher" className={styles.label}>
					Publisher
				</label>
				<input
					id="game-publisher"
					name="publisher"
					className={styles.input}
					value={publisher}
					disabled={submitting}
					onChange={(e) => setPublisher(e.target.value)}
				/>
			</p>

			<div className={styles.actions}>
				{onCancel && (
					<Button
						type="button"
						variant="secondary"
						className={styles.cancelBtn}
						disabled={submitting}
						onClick={onCancel}
					>
						Cancel
					</Button>
				)}
				<Button type="submit" disabled={submitting}>
					{submitting ? "Adding…" : "Add game"}
				</Button>
			</div>
		</form>
	);
}
