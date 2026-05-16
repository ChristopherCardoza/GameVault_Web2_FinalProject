import postgres from "postgres";
import Request from "../router/Request";
import Response, { StatusCode } from "../router/Response";
import Router from "../router/Router";

export default class GameController {
	private sql: postgres.Sql<any>;

	constructor(sql: postgres.Sql<any>) {
		this.sql = sql;
	}

	registerRoutes(router: Router) {
		router.get("/games", this.index);
		router.post("/games", this.addGame); //admin route

		router.get("/games/:id", this.getGame);
		router.put("/games/:id", this.updateGame); //admin route
		router.del("/games/:id", this.deleteGame); //admin route
	}

	index = async (req: Request, res: Response) => {
		res.send({
			statusCode: StatusCode.OK,
			message: "Game index route is working!",
		});
	};

	addGame = async (req: Request, res: Response) => {
		// Here implement logic to add a new game (ADMIN ONLY)
		res.send({
			statusCode: StatusCode.OK,
			message: "Add game logic here",
		});
	};

	getGame = async (req: Request, res: Response) => {
		// Here implement logic to get a game by id
		res.send({
			statusCode: StatusCode.OK,
			message: "Get game logic here",
		});
	};

	updateGame = async (req: Request, res: Response) => {
		// Here implement logic to update a game by id (ADMIN ONLY)
		res.send({
			statusCode: StatusCode.OK,
			message: "Update game logic here",
		});
	};

	deleteGame = async (req: Request, res: Response) => {
		// Here implement logic to delete a game by id (ADMIN ONLY)
		res.send({
			statusCode: StatusCode.OK,
			message: "Delete game logic here",
		});
	};
}
