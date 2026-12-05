import cookieParser from "cookie-parser";
import cors from "cors";
import type { NextFunction, Request, Response } from "express";
import express from "express";
import type { Config } from "./config.js";
import { createContainer } from "./container.js";

export function createApp(config: Config) {
	const app = express();
	const { routers } = createContainer(config);

	app.use(cors({ origin: config.corsOrigin, credentials: true }));
	app.use(express.json());
	app.use(cookieParser());

	app.use("/", routers.posts);
	app.use("/", routers.categories);
	app.use("/", routers.auth);

	app.use((_req: Request, res: Response) => {
		res.status(404).json({ message: "Route not found" });
	});

	app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
		console.error(err);
		res.status(500).json({ message: "Internal server error" });
	});

	return app;
}
