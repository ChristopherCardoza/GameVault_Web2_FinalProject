import postgres from "postgres";

export interface CartItemProps {
	id: string;
	user_id: string;
	game_id: string;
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
	): Promise<boolean> {
		await sql`DELETE FROM cart_items WHERE game_id = ${gameId} AND user_id = ${userId}`;
		return true;
	}

	static async checkout(
		sql: postgres.Sql<any>,
		userId: number,
	): Promise<boolean> {
		await sql`
            INSERT INTO purchased_games (user_id, game_id, purchased_price)
            SELECT c.user_id, c.game_id, g.price 
            FROM cart_items c
            JOIN games g ON c.game_id = g.id
            WHERE c.user_id = ${userId}
        `;
		await sql`DELETE FROM cart_items WHERE user_id = ${userId}`;
		return true;
	}
}
