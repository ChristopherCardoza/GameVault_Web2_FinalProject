import type { Review } from "../types";

export interface ApiReviewRow {
	id: number;
	user_id: number;
	game_id: number;
	rating: number;
	comment?: string;
	review_date?: string;
	username?: string;
}

export function mapApiReviewToClient(row: ApiReviewRow): Review {
	return {
		id: row.id,
		userId: row.user_id,
		gameId: row.game_id,
		rating: row.rating,
		comment: row.comment,
		reviewDate: row.review_date ?? new Date().toISOString(),
		username: row.username,
	};
}
