import postgres from "postgres";
import Request from "../router/Request";
import Response, { StatusCode } from "../router/Response";
import Router from "../router/Router";
import Cookie from "../auth/Cookie";
import User from "../models/User";

export default class AuthController {
	private sql: postgres.Sql<any>;

	constructor(sql: postgres.Sql<any>) {
		this.sql = sql;
	}

	registerRoutes(router: Router) {
		router.get("/register", this.register);
		router.post("/login", this.login);
		router.post("/logout", this.logout);
	}

	register = async (req: Request, res: Response) => {
		try {
			const body = req.body as any;
			const newUser = await User.register(
				this.sql,
				body.username,
				body.password,
			);

			if (!newUser) {
				res.send({
					statusCode: StatusCode.BadRequest,
					message: "Username already exists",
				});
				return;
			}

			req.session.data.userId = newUser.props.id;
			req.session.data.role = newUser.props.role;
			res.setCookie(new Cookie("session_id", req.session.id));

			res.send({
				statusCode: StatusCode.Created,
				message: "Registered successfully",
				payload: newUser.props,
			});
		} catch (error) {
			res.send({
				statusCode: StatusCode.InternalServerError,
				message: "Error registering",
			});
		}
	};

	login = async (req: Request, res: Response) => {
		try {
			const body = req.body as any;
			const user = await User.login(
				this.sql,
				body.username,
				body.password,
			);

			if (!user) {
				res.send({
					statusCode: StatusCode.Unauthorized,
					message: "Invalid credentials",
				});
				return;
			}

			req.session.data.userId = user.props.id;
			req.session.data.role = user.props.role;
			res.setCookie(new Cookie("session_id", req.session.id));

			res.send({
				statusCode: StatusCode.OK,
				message: "Logged in successfully",
				payload: user.props,
			});
		} catch (error) {
			res.send({
				statusCode: StatusCode.InternalServerError,
				message: "Error occurred while logging in",
			});
		}
	};

	logout = async (req: Request, res: Response) => {
		req.session.destroy();
		res.setCookie(new Cookie("session_id", "", -1));

		res.send({
			statusCode: StatusCode.OK,
			message: "Logged out successfully",
		});
	};
}
