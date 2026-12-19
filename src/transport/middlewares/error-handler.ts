import type { NextFunction, Request, Response } from "express";
import { AppError } from "../../shared/error.js";

export function errorHandler(
	err: unknown,
	_req: Request,
	res: Response,
	_next: NextFunction,
): void {
	if (err instanceof AppError) {
		res.status(err.statusCode).json({
			message: err.message,
			...(err.errors && { errors: err.errors }),
		});
		return;
	}

	console.error(err);
	res.status(500).json({ message: "Internal server error" });
}
