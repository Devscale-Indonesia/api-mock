import "dotenv/config";
import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import { auth } from "./modules/auth/route";
import { profile } from "./modules/profile/route";
import { todos } from "./modules/todos/route";

const app = new Hono();

app.route("/auth", auth);
app.route("/profile", profile);
app.route("/todos", todos);

app.onError((err, c) => {
	if (err instanceof HTTPException) {
		return c.json(
			{
				success: false,
				error: err.message,
			},
			err.status,
		);
	}

	return c.json(
		{
			success: false,
			error: "Internal Server Error",
		},
		500,
	);
});

serve(
	{
		fetch: app.fetch,
		port: 8000,
	},
	(info) => {
		console.log(`Server is running on http://localhost:${info.port}`);
	},
);
