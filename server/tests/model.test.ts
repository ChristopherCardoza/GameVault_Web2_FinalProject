import postgres from "postgres";
import User from "../src/models/User";
import Game, { GameProps } from "../src/models/Game";
import CartItem from "../src/models/CartItem";
import Review from "../src/models/Review";

describe("GameVault Model CRUD operations", () => {
	// Set up the connection to the DB.
	const sql = postgres({
		database: "GameVault",
	});

	beforeEach(async () => {
		// Anything you want to do before each test runs?
	});

	const createTestGame = async (props: Partial<GameProps> = {}) => {
		return await Game.create(sql, {
			title: props.title || "Test Game",
			description: props.description || "A great test game",
			price: props.price || 59.99,
			quantity: props.quantity || 10,
		});
	};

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
	});

	// Close the connection to the DB after all tests are done.
	afterAll(async () => {
		await sql.end();
	});

	//Game Test stuff
	test("Game was created and retrieved.", async () => {
		const game = await createTestGame({ title: "Zelda" });
		const readGame = await Game.read(sql, game.props.id!);

		expect(readGame).not.toBeNull();
		expect(readGame?.props.title).toBe("Zelda");
		expect(readGame?.props.price).toBe("59.99");
	});

	test("Game was updated.", async () => {
		const game = await createTestGame();
		await Game.update(sql, game.props.id!, {
			...game.props,
			title: "Updated Title",
		});

		const updatedGame = await Game.read(sql, game.props.id!);
		expect(updatedGame?.props.title).toBe("Updated Title");
	});

	//User Test stuff
	test("User was registered and could login.", async () => {
		const user = await User.register(sql, "test_user", "password123");
		expect(user).not.toBeNull();
		expect(user?.props.username).toBe("test_user");

		const loggedIn = await User.login(sql, "test_user", "password123");
		expect(loggedIn).not.toBeNull();
	});

	test("Duplicate username returns null.", async () => {
		await User.register(sql, "test_user", "password123");
		const duplicate = await User.register(
			sql,
			"test_user",
			"different_password",
		);
		expect(duplicate).toBeNull();
	});

	//Cart test stuff
	test("Item added to cart and checkout deducts stock.", async () => {
		const user = await User.register(sql, "buyer", "pass");
		const game = await createTestGame({ quantity: 5 });

		const added = await CartItem.add(
			sql,
			user!.props.id!,
			game.props.id!,
			2,
		);
		expect(added).toBe(true);

		const checkedOut = await CartItem.checkout(sql, user!.props.id!);
		expect(checkedOut).toBe(true);

		const updatedGame = await Game.read(sql, game.props.id!);
		expect(updatedGame?.props.quantity).toBe(3);
	});

	test("Cart rejects addition if stock is insufficient.", async () => {
		const user = await User.register(sql, "buyer", "pass");
		const game = await createTestGame({ quantity: 1 });

		await expect(
			CartItem.add(sql, user!.props.id!, game.props.id!, 2),
		).rejects.toThrow("NOT_ENOUGH_STOCK");
	});
});
