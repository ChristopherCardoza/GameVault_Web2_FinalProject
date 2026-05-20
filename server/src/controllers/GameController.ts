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
		try {
			if (
				req.session?.data?.role !== "manager" &&
				req.session?.data?.role !== "admin"
			) {
				res.send({
					statusCode: StatusCode.Forbidden,
					message: "Only managers/admins can add games.",
				});
				return;
			}

			const body = req.body as any;

			const newGame = await Game.create(this.sql, body);

			res.send({
				statusCode: StatusCode.Created,
				message: "Game added successfully",
				payload: newGame.props,
			});
		} catch (error) {
			res.send({
				statusCode: StatusCode.InternalServerError,
				message: "Error adding game",
			});
		}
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
		try {
			if (
				req.session?.data?.role !== "manager" &&
				req.session?.data?.role !== "admin"
			) {
				res.send({
					statusCode: StatusCode.Forbidden,
					message: "Only managers can update games.",
				});
				return;
			}

			const urlParts = req.getURL().pathname.split("/");
			const id = parseInt(urlParts[urlParts.length - 1]);
			const body = req.body as any;

			const updatedGame = await Game.update(this.sql, id, body);

			if (!updatedGame) {
				res.send({
					statusCode: StatusCode.NotFound,
					message: "Game not found",
				});
				return;
			}
			res.send({
				statusCode: StatusCode.OK,
				message: "Game updated successfully",
				payload: updatedGame.props,
			});
		} catch (error) {
			res.send({
				statusCode: StatusCode.InternalServerError,
				message: "Error updating game",
			});
		}
	};

	deleteGame = async (req: Request, res: Response) => {
		try {
			if (
				req.session?.data?.role !== "manager" &&
				req.session?.data?.role !== "admin"
			) {
				res.send({
					statusCode: StatusCode.Forbidden,
					message: "Only managers can delete games.",
				});
				return;
			}

			const urlParts = req.getURL().pathname.split("/");
			const id = parseInt(urlParts[urlParts.length - 1]);

			const success = await Game.delete(this.sql, id);

			if (!success) {
				res.send({
					statusCode: StatusCode.NotFound,
					message: "Game not found",
				});
				return;
			}
			res.send({
				statusCode: StatusCode.OK,
				message: "Game deleted successfully",
			});
		} catch (error) {
			res.send({
				statusCode: StatusCode.InternalServerError,
				message: "Error deleting game",
			});
		}
	};
}
