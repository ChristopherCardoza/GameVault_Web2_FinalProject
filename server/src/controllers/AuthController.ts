import postgres from "postgres";
import Request from "../router/Request";
import Response, { StatusCode } from "../router/Response";
import Router from "../router/Router";

export default class AuthController {
	private sql: postgres.Sql<any>;

	constructor(sql: postgres.Sql<any>) {
		this.sql = sql;
	};

	registerRoutes(router: Router) {
		router.get("/login", this.showLogin);
		router.post("/login", this.login);
		router.post("/logout", this.logout);
	};

	showLogin = async (req: Request, res: Response) => {
		res.send({
			statusCode: StatusCode.OK,
			message: "Login view route",
		});
	};

	login = async (req: Request, res: Response) => {
		// Implement login logic here
		res.send({
			statusCode: StatusCode.OK,
			message: "Login logic here",
		});
	};

	logout = async (req: Request, res: Response) => {
		// Implement logout logic here
		res.send({
			statusCode: StatusCode.OK,
			message: "Logout logic here",
		});
	};
}
