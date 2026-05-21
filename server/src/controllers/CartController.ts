import postgres from "postgres";
import Request from "../router/Request";
import Response, { StatusCode } from "../router/Response";
import Router from "../router/Router";
import CartItem from "../models/CartItem";

export default class CartController {
	private sql: postgres.Sql<any>;

	constructor(sql: postgres.Sql<any>) {
		this.sql = sql;
	}

	registerRoutes(router: Router) {
		router.get("/cart", this.viewCart);
		router.post("/cart/checkout", this.checkout);

		router.post("/cart/:id", this.addToCart);
		router.del("/cart/:id", this.removeItem);
	}

	private getUserIdOrReject(req: Request, res: Response): number | null {
		const userId = req.session?.data?.userId;
		if (!userId) {
			res.send({
				statusCode: StatusCode.Unauthorized,
				message: "You must be logged in.",
			});
			return null;
		}
		return userId;
	}

	viewCart = async (req: Request, res: Response) => {
		try {
			const userId = this.getUserIdOrReject(req, res);
			if (!userId) return;

			const cart = await CartItem.getCart(this.sql, userId);
			res.send({
				statusCode: StatusCode.OK,
				message: "Cart retrieved successfully",
				payload: cart.map((item) => item.props),
			});
		} catch (error) {
			res.send({
				statusCode: StatusCode.InternalServerError,
				message: "Error occurred while retrieving cart",
			});
		}
	};

	checkout = async (req: Request, res: Response) => {
		try {
			const userId = this.getUserIdOrReject(req, res);
			if (!userId) return;

			await CartItem.checkout(this.sql, userId);
			res.send({
				statusCode: StatusCode.OK,
				message: "Checkout successful",
			});
		} catch (error) {
			res.send({
				statusCode: StatusCode.InternalServerError,
				message: "Error occurred while checking out",
			});
		}
	};

	addToCart = async (req: Request, res: Response) => {
		try {
			const userId = this.getUserIdOrReject(req, res);
			if (!userId) return;

			const urlParts = req.getURL().pathname.split("/");
			const gameId = parseInt(urlParts[urlParts.length - 1]);

			const body = req.body as any;
			const amountToAdd = body?.quantity ? parseInt(body.quantity) : 1;

			await CartItem.add(this.sql, userId, gameId, amountToAdd);

			res.send({
				statusCode: StatusCode.OK,
				message: "Game added to cart successfully",
			});
		} catch (error) {
			if ((error as Error).message === "NOT_ENOUGH_STOCK") {
				res.send({
					statusCode: StatusCode.BadRequest,
					message: "Not enough copies in stock!",
				});
				return;
			}

			res.send({
				statusCode: StatusCode.InternalServerError,
				message: "Error occurred while adding to cart",
			});
		}
	};

	removeItem = async (req: Request, res: Response) => {
		try {
			const userId = this.getUserIdOrReject(req, res);
			if (!userId) return;

			const urlParts = req.getURL().pathname.split("/");
			const gameId = parseInt(urlParts[urlParts.length - 1]);

			await CartItem.remove(this.sql, userId, gameId);
			res.send({
				statusCode: StatusCode.OK,
				message: "Game removed from cart successfully",
			});
		} catch (error) {
			res.send({
				statusCode: StatusCode.InternalServerError,
				message: "Error occurred while removing from cart",
			});
		}
	};
}
