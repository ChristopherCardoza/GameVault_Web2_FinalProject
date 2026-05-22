import postgres from "postgres";
import { StatusCode } from "../src/router/Response";
import { HttpResponse, clearCookies, makeHttpRequest } from "./client";
import Server from "../src/Server";
import SessionManager from "../src/auth/SessionManager";

describe("GameVault HTTP operations", () => {
	const sql = postgres({
		database: "GameVault",
	});

	const server = new Server({
		host: "localhost",
		port: 3001,
		sql,
	});

	beforeEach(async () => {
		// Anything you want to do before each test runs?
	});

	beforeAll(async () => {
		await server.start();
	});

	/**
	 * Clean up the database after each test. This function deletes all the rows
	 * from the todos and subtodos tables and resets the sequence for each table.
	 * @see https://www.postgresql.org/docs/13/sql-altersequence.html
	 */
	afterEach(async () => {
		// Replace the table_name with the name of the table(s) you want to clean up.
		const tables = [
			"reviews",
			"purchased_games",
			"cart_items",
			"games",
			"users",
		];

		try {
			for (const table of tables) {
				await sql.unsafe(`DELETE FROM ${table}`);
				await sql.unsafe(
					`ALTER SEQUENCE ${table}_id_seq RESTART WITH 1;`,
				);
			}
		} catch (error) {
			console.error(error);
		}

		await makeHttpRequest("POST", "/logout");
		clearCookies();
	});

	afterAll(async () => {
		await sql.end();
		await server.stop();
		SessionManager.getInstance().stopCleanUp();
	});

	test("Homepage was retrieved successfully.", async () => {
		const { statusCode, body }: HttpResponse = await makeHttpRequest(
			"GET",
			"/",
		);

		expect(statusCode).toBe(StatusCode.OK);
		expect(body.message).toBe("Welcome to GameVault API");
	});

	//Authentication Tests
	test("User can register and login.", async () => {
		const regRes = await makeHttpRequest("POST", "/register", {
			username: "jaden",
			password: "password123",
		});
		expect(regRes.statusCode).toBe(StatusCode.Created);

		clearCookies();

		const loginRes = await makeHttpRequest("POST", "/login", {
			username: "jaden",
			password: "password123",
		});
		expect(loginRes.statusCode).toBe(StatusCode.OK);
		expect(loginRes.body.message).toBe("Logged in successfully");
	});

	test("Missing credentials returns Bad Request.", async () => {
		const { statusCode, body } = await makeHttpRequest("POST", "/login", {
			username: "jaden",
		});
		expect(statusCode).toBe(StatusCode.BadRequest);
		expect(body.message).toBe("Username and password are required.");
	});

	//Game Tests
	test("Admin can create a game, user can view it.", async () => {
		await sql`INSERT INTO users (username, password, role) VALUES ('admin1', 'pass', 'admin')`;
		await makeHttpRequest("POST", "/login", {
			username: "admin1",
			password: "pass",
		});

		const createRes = await makeHttpRequest("POST", "/games", {
			title: "Super Mario",
			description: "A classic",
			price: 49.99,
			quantity: 5,
		});
		expect(createRes.statusCode).toBe(StatusCode.Created);

		clearCookies();
		const getRes = await makeHttpRequest("GET", "/games");
		expect(getRes.statusCode).toBe(StatusCode.OK);
		expect(getRes.body.payload[0].title).toBe("Super Mario");
	});

	//Cart Tests
	test("Unauthenticated user cannot view cart.", async () => {
		const { statusCode, body } = await makeHttpRequest("GET", "/cart");
		expect(statusCode).toBe(StatusCode.Unauthorized);
		expect(body.message).toBe("You must be logged in.");
	});

	//Review Tests
	test("Cannot review an unpurchased game.", async () => {
		await makeHttpRequest("POST", "/register", {
			username: "gamer1",
			password: "123",
		});
		await sql`INSERT INTO games (title, description, price, quantity) VALUES ('Test Game', 'Desc', 10, 10)`;

		const reviewRes = await makeHttpRequest("POST", "/games/1/reviews", {
			rating: 5,
			comment: "Great game!",
		});

		expect(reviewRes.statusCode).toBe(StatusCode.Forbidden);
		expect(reviewRes.body.message).toBe(
			"You can only review games you have purchased!",
		);
	});
});
