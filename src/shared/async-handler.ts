import type { NextFunction, Request, RequestHandler, Response } from "express";

export const asyncHandler =
	<P = unknown, ResBody = unknown, ReqBody = unknown, Q = unknown>(
		fn: (
			req: Request<P, ResBody, ReqBody, Q>,
			res: Response,
			next: NextFunction,
		) => Promise<unknown>,
	): RequestHandler<P, ResBody, ReqBody, Q> =>
	(req, res, next) => {
		fn(req, res, next).catch(next);
	};
