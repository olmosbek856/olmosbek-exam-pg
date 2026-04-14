import Fastify from "fastify";
import cors from "@fastify/cors";
import { query } from "./utils/pg.js";
import * as Q from "./db/index.js";

const app = Fastify();

await app.register(cors);

app.get("/users", async (req, res) => {
  return [];
});

app.get("/users/:id", async (req, res) => {
  const { id } = req.params;
  const userId = parseInt(id, 10);
  const page = parseInt(req.query.page, 10) || 1;
  const count = parseInt(req.query.count, 10) || 10;

  const users = await query(Q.USER_BY_ID, userId);
  const user = users[0];

  if (!user || !user.is_admin) {
    return {
      message: "Siz admin emassiz",
    };
  }

  const allUsers = await query(Q.USERS, page, count);

  return allUsers;
});

app.post("/signup", (req, res) => {});

app.post("/login", (req, res) => {});

app.listen({
  port: process.env.PG_BACKEND_PORT - 0 || 3000,
});
