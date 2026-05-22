import postgres from "postgres";

export interface ReviewProps {
	id?: number;
	user_id: number;
	game_id: number;
	rating: number;
	comment: string;
	review_date?: Date | string;
	username?: string;
}

export default class Review {
	constructor(
		private sql: postgres.Sql<any>,
		public props: ReviewProps,
	) {}

	static async readByGameId(
		sql: postgres.Sql<any>,
		gameId: number,
	): Promise<Review[]> {
		const rows = await sql`
            SELECT r.*, u.username 
            FROM reviews r
            JOIN users u ON r.user_id = u.id
            WHERE r.game_id = ${gameId}
            ORDER BY r.review_date DESC
        `;
		return rows.map((row) => new Review(sql, row as ReviewProps));
	}

	static async create(
		sql: postgres.Sql<any>,
		props: ReviewProps,
	): Promise<Review> {
		const rows = await sql`
            INSERT INTO reviews (user_id, game_id, rating, comment)
            VALUES (${props.user_id}, ${props.game_id}, ${props.rating}, ${props.comment})
            RETURNING *;
        `;
		return new Review(sql, rows[0] as ReviewProps);
	}

	static async delete(
		sql: postgres.Sql<any>,
		reviewId: number,
	): Promise<boolean> {
		const result = await sql`DELETE FROM reviews WHERE id = ${reviewId}`;
		return result.count > 0;
	}

	static async hasPurchased(
		sql: postgres.Sql<any>,
		userId: number,
		gameId: number,
	): Promise<boolean> {
		const rows = await sql`
            SELECT id FROM purchased_games 
            WHERE user_id = ${userId} AND game_id = ${gameId} LIMIT 1
        `;
		return rows.length > 0;
	}

	static async hasReviewed(
		sql: postgres.Sql<any>,
		userId: number,
		gameId: number,
	): Promise<boolean> {
		const rows = await sql`
            SELECT id FROM reviews 
            WHERE user_id = ${userId} AND game_id = ${gameId} LIMIT 1
        `;
		return rows.length > 0;
	}
}
