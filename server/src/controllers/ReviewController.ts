import postgres from "postgres";
import Request from "../router/Request";
import Response, { StatusCode } from "../router/Response";
import Router from "../router/Router";

export default class ReviewController {
    private sql: postgres.Sql<any>;

    constructor(sql: postgres.Sql<any>) {
        this.sql = sql;
    };

    registerRoutes(router: Router) {
        router.post("/games/:gameId/reviews", this.addReview);
        router.del("/games/:gameId/reviews/:reviewId", this.deleteReview);
    };

    addReview = async (req: Request, res: Response) => {
        // Implement logic to add a review for a game here
        res.send({
            statusCode: StatusCode.OK,
            message: "Add review logic here",
        });
    };

    deleteReview = async (req: Request, res: Response) => {
        // Implement logic to delete a review for a game here
        res.send({
            statusCode: StatusCode.OK,
            message: "Delete review logic here",
        });
    };

}