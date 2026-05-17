import postgres from "postgres";
import Request from "../router/Request";
import Response, { StatusCode } from "../router/Response";
import Router from "../router/Router";
import Game from "../models/Game";

/**
 * Controller for handling Todo CRUD operations.
 * Routes are registered in the `registerRoutes` method.
 * Each method should be called when a request is made to the corresponding route.
 */
export default class HomeController {
	private sql: postgres.Sql<any>;

	constructor(sql: postgres.Sql<any>) {
		this.sql = sql;
	}

	/**
	 * To register a route, call the corresponding method on
	 * the router instance based on the HTTP method of the route.
	 *
	 * @param router Router instance to register routes on.
	 *
	 * @example router.get("/todos", this.getTodoList);
	 */
	registerRoutes(router: Router) {
		// Any routes that include a `:id` parameter should be registered last.
		router.get("/", this.index);
	}

	index = async (req: Request, res: Response) => {
		try {
			const allGames = await Game.readAll(this.sql);
			res.send({
				statusCode: StatusCode.OK,
				message: "Welcome to GameVault API",
				payload: allGames.map((game) => game.props),
			});
		} catch (error) {
			res.send({
				statusCode: StatusCode.InternalServerError,
				message: "Error retrieving games",
			});
		}
	};
}
