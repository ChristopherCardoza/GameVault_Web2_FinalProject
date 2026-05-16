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
    }

}