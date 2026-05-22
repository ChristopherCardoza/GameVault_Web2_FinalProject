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
		router.get("/games/:gameId/reviews", this.listReviews);
	}

	addReview = async (req: Request, res: Response) => {
		try {
			const userId = req.session?.data?.userId;
			if (!userId) {
				res.send({
					statusCode: StatusCode.Unauthorized,
					message: "You must log in to leave a review.",
				});
				return;
			}

			const urlParts = req.getURL().pathname.split("/");
			const gameId = parseInt(urlParts[2]);
			const body = req.body as { rating: number; comment: string };

			if (body.rating < 1 || body.rating > 5) {
				res.send({
					statusCode: StatusCode.BadRequest,
					message: "Rating must be between 1 and 5.",
				});
				return;
			}

			const ownsGame = await Review.hasPurchased(
				this.sql,
				userId,
				gameId,
			);
			if (!ownsGame) {
				res.send({
					statusCode: StatusCode.Forbidden,
					message: "You can only review games you have purchased!",
				});
				return;
			}

			const alreadyReviewed = await Review.hasReviewed(
				this.sql,
				userId,
				gameId,
			);
			if (alreadyReviewed) {
				res.send({
					statusCode: StatusCode.BadRequest,
					message: "You have already reviewed this game.",
				});
				return;
			}

			const newReview = await Review.create(this.sql, {
				user_id: userId,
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
			const userId = req.session?.data?.userId;
			const role = req.session?.data?.role;
			if (!userId) {
				res.send({
					statusCode: StatusCode.Unauthorized,
					message: "You must be logged in.",
				});
				return;
			}

			const urlParts = req.getURL().pathname.split("/");
			const reviewId = parseInt(urlParts[4]);

			const isAdmin = role === "admin" || role === "manager";

			const result = await this.sql`
                DELETE FROM reviews 
                WHERE id = ${reviewId} ${isAdmin ? this.sql`` : this.sql`AND user_id = ${userId}`}
            `;

			if (result.count === 0) {
				res.send({
					statusCode: StatusCode.NotFound,
					message:
						"Review not found, or you do not have permission to delete it.",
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

	listReviews = async (req: Request, res: Response) => {
		try {
			const gameId = parseInt(req.getURL().pathname.split("/")[2]);
			const reviews = await Review.readByGameId(this.sql, gameId);
			res.send({
				statusCode: StatusCode.OK,
				message: "Reviews retrieved",
				payload: reviews.map((r) => r.props),
			});
		} catch (error) {
			res.send({
				statusCode: StatusCode.InternalServerError,
				message: "Error retrieving reviews",
			});
		}
	};
}
