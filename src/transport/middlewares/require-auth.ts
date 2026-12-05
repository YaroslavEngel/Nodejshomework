import type { NextFunction, Request, Response } from "express";
import type { TokenService } from "../../lib/token.js";
import { readAccessToken } from "../cookies/auth-cookie.js";

export function createRequireAuth(tokens: TokenService) {
	return (req: Request, res: Response, next: NextFunction): void => {
		const token = readAccessToken(req);

		if (!token) {
			res.status(401).json({ message: "Not authenticated" });
			return;
		}

		const userId = tokens.verifyAccessToken(token);

		if (userId === undefined) {
			res.status(401).json({ message: "Invalid access token" });
			return;
		}

		res.locals.userId = userId;
		next();
	};
}
