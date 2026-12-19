import type { NextFunction, Request, Response } from "express";
import type { TokenService } from "../../lib/token.js";
import { UnauthorizedError } from "../../shared/error.js";
import { readAccessToken } from "../cookies/auth-cookie.js";

export function createRequireAuth(tokens: TokenService) {
	return (req: Request, res: Response, next: NextFunction): void => {
		const token = readAccessToken(req);

		if (!token) {
			next(new UnauthorizedError("Not authenticated"));
			return;
		}

		const userId = tokens.verifyAccessToken(token);

		if (userId === undefined) {
			next(new UnauthorizedError("Invalid access token"));
			return;
		}

		res.locals.userId = userId;
		next();
	};
}
