import postgres from "postgres";

export interface UserProps {
	id?: number;
	username: string;
	password?: string;
	role: string;
}

export default class User {
	constructor(
		private sql: postgres.Sql<any>,
		public props: UserProps,
	) {}

	static async register(
		sql: postgres.Sql<any>,
		username: string,
		password: string,
	): Promise<User | null> {
		try {
			const rows = await sql`
                INSERT INTO users (username, password) 
                VALUES (${username}, ${password}) 
                RETURNING id, username, role;
            `;
			return new User(sql, rows[0] as UserProps);
		} catch (error) {
			return null;
		}
	}

	static async login(
		sql: postgres.Sql<any>,
		username: string,
		password: string,
	): Promise<User | null> {
		const rows = await sql`
            SELECT id, username, role FROM users 
            WHERE username = ${username} AND password = ${password}
        `;

		if (rows.length === 0) return null;
		return new User(sql, rows[0] as UserProps);
	}
}
