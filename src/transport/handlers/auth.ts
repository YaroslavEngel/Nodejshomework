import type { Request, Response } from "express";
import { ConflictError, UnauthorizedError } from "../../domain/errors.js";
import type { LoginDto, RegisterDto } from "../../dto/user_dto.js";
import type { AuthService } from "../../services/auth/auth.types.js";
import {
	clearAuthCookies,
	readRefreshToken,
	setAuthCookies,
} from "../cookies/auth-cookie.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function createAuthHandlers(auth: AuthService) {
	const register = async (
		req: Request<unknown, unknown, RegisterDto>,
		res: Response,
	): Promise<Response> => {
		const { email, password } = req.body ?? {};
		const errors: string[] = [];

		if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
			errors.push('"email" must be a valid email');
		}

		if (typeof password !== "string" || password.length < 6) {
			errors.push('"password" must be a string with at least 6 characters');
		}

		if (errors.length > 0) {
			return res.status(422).json({ message: "Validation error", errors });
		}

		try {
			const user = await auth.register({ email, password });
			return res.status(201).json(user);
		} catch (error) {
			if (error instanceof ConflictError) {
				return res.status(409).json({ message: error.message });
			}

			throw error;
		}
	};

	const login = async (
		req: Request<unknown, unknown, LoginDto>,
		res: Response,
	): Promise<Response> => {
		const { email, password } = req.body ?? {};
		const errors: string[] = [];

		if (typeof email !== "string" || !email.trim()) {
			errors.push('"email" is required and must be a non-empty string');
		}

		if (typeof password !== "string" || !password) {
			errors.push('"password" is required and must be a non-empty string');
		}

		if (errors.length > 0) {
			return res.status(422).json({ message: "Validation error", errors });
		}

		try {
			const { user, ...tokens } = await auth.login({ email, password });
			setAuthCookies(res, tokens);

			return res.status(200).json(user);
		} catch (error) {
			if (error instanceof UnauthorizedError) {
				return res.status(401).json({ message: error.message });
			}

			throw error;
		}
	};

	const refresh = async (req: Request, res: Response): Promise<Response> => {
		const token = readRefreshToken(req);

		if (!token) {
			return res.status(401).json({ message: "Refresh token is missing" });
		}

		try {
			const { user, ...tokens } = await auth.refresh(token);
			setAuthCookies(res, tokens);

			return res.status(200).json(user);
		} catch (error) {
			if (error instanceof UnauthorizedError) {
				return res.status(401).json({ message: error.message });
			}

			throw error;
		}
	};

	const logout = async (req: Request, res: Response): Promise<Response> => {
		const token = readRefreshToken(req);

		if (token) {
			await auth.logout(token);
		}

		clearAuthCookies(res);

		return res.status(200).json({ message: "Logged out" });
	};

	const me = async (_req: Request, res: Response): Promise<Response> => {
		const userId = res.locals.userId;

		if (userId === undefined) {
			return res.status(401).json({ message: "Not authenticated" });
		}

		try {
			const user = await auth.getMe(userId);
			return res.status(200).json(user);
		} catch (error) {
			if (error instanceof UnauthorizedError) {
				return res.status(401).json({ message: error.message });
			}

			throw error;
		}
	};

	return { register, login, refresh, logout, me };
}
