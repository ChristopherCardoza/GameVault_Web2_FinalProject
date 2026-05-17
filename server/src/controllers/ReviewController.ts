import postgres from "postgres";
import Request from "../router/Request";
import Response, { StatusCode } from "../router/Response";
import Router from "../router/Router";
import Review from "../models/Review";

export default class ReviewController {
	private sql: postgres.Sql<any>;

	constructor(sql: postgres.Sql<any>) {
		this.sql = sql;
	}

	registerRoutes(router: Router) {
		router.post("/games/:gameId/reviews", this.addReview);
		router.del("/games/:gameId/reviews/:reviewId", this.deleteReview);
	}

	addReview = async (req: Request, res: Response) => {
		try {
			const urlParts = req.getURL().pathname.split("/");
			const gameId = parseInt(urlParts[2]);
			const body = req.body as { rating: number; comment: string };
			const fakeUserId = 1; //TEMP UNTIL AUTHENTICATION IS SET UP

			//TODO once auth is set up check to see if user actually has purchased the game, and doesnt have a review for it

			const newReview = await Review.create(this.sql, {
				user_id: fakeUserId,
				game_id: gameId,
				rating: body.rating,
				comment: body.comment,
			});

			res.send({
				statusCode: StatusCode.Created,
				message: "Review added successfully",
				payload: newReview.props,
			});
		} catch (error) {
			res.send({
				statusCode: StatusCode.InternalServerError,
				message: "Error adding review",
			});
		}
	};

	deleteReview = async (req: Request, res: Response) => {
		try {
			const urlParts = req.getURL().pathname.split("/");
			const reviewId = parseInt(urlParts[4]);

			const success = await Review.delete(this.sql, reviewId);
			if (!success) {
				res.send({
					statusCode: StatusCode.NotFound,
					message: "Review not found",
				});
				return;
			}

			res.send({
				statusCode: StatusCode.OK,
				message: "Review deleted successfully",
			});
		} catch (error) {
			res.send({
				statusCode: StatusCode.InternalServerError,
				message: "Error deleting review",
			});
		}
	};
}
