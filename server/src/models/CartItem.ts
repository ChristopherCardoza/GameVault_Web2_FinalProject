import postgres from "postgres";

export interface CartItemProps {
	id?: number;
	user_id: number;
	game_id: number;
	title?: string;
	price?: number;
}

export default class CartItem {
	constructor(
		private sql: postgres.Sql<any>,
		public props: CartItemProps,
	) {}

	static async getCart(
		sql: postgres.Sql<any>,
		userId: number,
	): Promise<CartItem[]> {
		const rows = await sql`
            SELECT c.id, c.user_id, c.game_id, g.title, g.price 
            FROM cart_items c
            JOIN games g ON c.game_id = g.id
            WHERE c.user_id = ${userId}
        `;
		return rows.map((row) => new CartItem(sql, row as CartItemProps));
	}

	static async add(
		sql: postgres.Sql<any>,
		userId: number,
		gameId: number,
		amountToAdd: number = 1,
	): Promise<boolean> {
<<<<<<< HEAD
		try {
			const gameCheck =
				await sql`SELECT quantity FROM games WHERE id = ${gameId}`;
			if (gameCheck.length === 0) return false;
			const totalStock = gameCheck[0].quantity;

			const cartCheck =
				await sql`SELECT COUNT(*) as count FROM cart_items WHERE user_id = ${userId} AND game_id = ${gameId}`;
			const currentlyInCart = parseInt(cartCheck[0].count);

			if (currentlyInCart + amountToAdd > totalStock) {
				throw new Error("NOT_ENOUGH_STOCK");
			}

			for (let i = 0; i < amountToAdd; i++) {
				await sql`INSERT INTO cart_items (user_id, game_id) VALUES (${userId}, ${gameId})`;
			}
			return true;
		} catch (error) {
			console.error("Error adding to cart:", error);
			return false;
		}
=======
		const gameCheck =
			await sql`SELECT quantity FROM games WHERE id = ${gameId}`;
		if (gameCheck.length === 0) return false;
		const totalStock = gameCheck[0].quantity;

		const cartCheck =
			await sql`SELECT COUNT(*) as count FROM cart_items WHERE user_id = ${userId} AND game_id = ${gameId}`;
		const currentlyInCart = parseInt(cartCheck[0].count);

		if (currentlyInCart + amountToAdd > totalStock) {
			throw new Error("NOT_ENOUGH_STOCK");
		}
		for (let i = 0; i < amountToAdd; i++) {
			await sql`INSERT INTO cart_items (user_id, game_id) VALUES (${userId}, ${gameId})`;
		}
		return true;
>>>>>>> 66783ebc08ca70c62884703d6c1fe97a59c779ad
	}

	static async remove(
		sql: postgres.Sql<any>,
		userId: number,
		gameId: number,
	): Promise<boolean> {
		try {
			const result = await sql`
                DELETE FROM cart_items 
                WHERE game_id = ${gameId} AND user_id = ${userId}
            `;
			return result.count > 0;
		} catch (error) {
			console.error("Error removing from cart:", error);
			return false;
		}
	}

	static async checkout(
		sql: postgres.Sql<any>,
		userId: number,
	): Promise<boolean> {
		try {
			const cartCheck =
				await sql`SELECT id FROM cart_items WHERE user_id = ${userId}`;
			if (cartCheck.length === 0) return false;

			const insertResult = await sql`
                INSERT INTO purchased_games (user_id, game_id, purchased_price)
                SELECT c.user_id, c.game_id, g.price 
                FROM cart_items c
                JOIN games g ON c.game_id = g.id
                WHERE c.user_id = ${userId}
            `;
			if (insertResult.count === 0) return false;

			await sql`
                UPDATE games 
                SET quantity = games.quantity - cart_counts.qty
                FROM (
                    SELECT game_id, COUNT(*) as qty 
                    FROM cart_items 
                    WHERE user_id = ${userId} 
                    GROUP BY game_id
                ) AS cart_counts
                WHERE games.id = cart_counts.game_id
            `;

			const deleteResult =
				await sql`DELETE FROM cart_items WHERE user_id = ${userId}`;
			return deleteResult.count > 0;
		} catch (error) {
			console.error("Error during checkout:", error);
			return false;
		}
	}
}
