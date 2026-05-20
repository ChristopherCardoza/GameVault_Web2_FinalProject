import postgres from "postgres";
import {
	camelToSnake,
	convertToCase,
	createUTCDate,
	snakeToCamel,
} from "../utils";

export interface GameProps {
	id?: number;
	title: string;
	description: string;
	price: number;
	release_date?: string | Date;
	genre?: string;
	quantity: number;
	publisher?: string;
	image_url?: string;
}

export default class Game {
	constructor(
		private sql: postgres.Sql<any>,
		public props: GameProps,
	) {}

	static async create(
		sql: postgres.Sql<any>,
		props: GameProps,
	): Promise<Game> {
		const rows = await sql`
            INSERT INTO games (
                title, description, price, release_date, genre, quantity, publisher, image_url
            ) VALUES (
                ${props.title}, ${props.description}, ${props.price}, 
                ${props.release_date || null}, ${props.genre || null}, 
                ${props.quantity || 0}, ${props.publisher || null}, ${props.image_url || null}
            )
            RETURNING *;
        `;
		return new Game(sql, rows[0] as GameProps);
	}

	static async read(
		sql: postgres.Sql<any>,
		id: number,
	): Promise<Game | null> {
		const rows = await sql`SELECT * FROM games WHERE id = ${id}`;
		if (rows.length === 0) {
			return null;
		}

		return new Game(sql, rows[0] as GameProps);
	}

	static async readAll(sql: postgres.Sql<any>): Promise<Game[]> {
		const rows = await sql`SELECT * FROM games`;
		return rows.map((row) => new Game(sql, row as GameProps));
	}

	static async update(
		sql: postgres.Sql<any>,
		id: number,
		props: GameProps,
	): Promise<Game | null> {
		const rows = await sql`
			UPDATE games SET
				title = ${props.title},
				description = ${props.description},
				price = ${props.price},
				release_date = ${props.release_date || null},
				genre = ${props.genre || null},
				quantity = ${props.quantity || 0},
				publisher = ${props.publisher || null},
				image_url = ${props.image_url || null}
			WHERE id = ${id}
			RETURNING *;
		`;

		if (rows.length === 0) return null;
		return new Game(sql, rows[0] as GameProps);
	}

	static async delete(sql: postgres.Sql<any>, id: number): Promise<boolean> {
		const result = await sql`DELETE FROM games WHERE id = ${id}`;
		return result.count > 0;
	}
}
