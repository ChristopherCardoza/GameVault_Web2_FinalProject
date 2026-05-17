import postgres from "postgres";
import Request from "../router/Request";
import Response, { StatusCode } from "../router/Response";
import Router from "../router/Router";
import Game from "../models/Game";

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
		try {
			const games = await Game.readAll(this.sql);
			res.send({
				statusCode: StatusCode.OK,
				message: "Games retrieved successfully",
				payload: games.map((game) => game.props),
			});
		} catch (error) {
			res.send({
				statusCode: StatusCode.InternalServerError,
				message: "Error retrieving games",
			});
		}
	};

	addGame = async (req: Request, res: Response) => {
		//TODO Here implement logic to add a new game (ADMIN ONLY)
		res.send({
			statusCode: StatusCode.OK,
			message: "Add game logic here",
		});
	};

	getGame = async (req: Request, res: Response) => {
		try {
			const urlParts = req.getURL().pathname.split("/");
			const id = parseInt(urlParts[urlParts.length - 1]);
			const game = await Game.read(this.sql, id);
			if (!game) {
				res.send({
					statusCode: StatusCode.NotFound,
					message: "Game not found",
				});
				return;
			}
			res.send({
				statusCode: StatusCode.OK,
				message: "Game retrieved successfully",
				payload: game.props,
			});
		} catch (error) {
			res.send({
				statusCode: StatusCode.InternalServerError,
				message: "Error retrieving game",
			});
		}
	};

	updateGame = async (req: Request, res: Response) => {
		//TODO Here implement logic to update a game by id (ADMIN ONLY) - These remaining need to be done with authenticatoin which is not set up yet
		res.send({
			statusCode: StatusCode.OK,
			message: "Update game logic here",
		});
	};

	deleteGame = async (req: Request, res: Response) => {
		//TODO Here implement logic to delete a game by id (ADMIN ONLY)
		res.send({
			statusCode: StatusCode.OK,
			message: "Delete game logic here",
		});
	};
}
