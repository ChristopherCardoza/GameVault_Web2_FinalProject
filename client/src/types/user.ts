/** User payload returned by POST /login and POST /register. */
export interface User {
	id: number;
	username: string;
	role: string;
}
