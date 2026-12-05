import { createHash, randomUUID } from "node:crypto";
import jwt from "jsonwebtoken";
import type { Config } from "../config.js";

export interface TokenService {
	signAccessToken(userId: number): string;
	verifyAccessToken(token: string): number | undefined;
	signRefreshToken(userId: number): string;
	verifyRefreshToken(token: string): boolean;
	hashRefreshToken(token: string): string;
}

export function createTokenService(options: Config["jwt"]): TokenService {
	const { secret, accessTtlMs, refreshTtlMs } = options;

	const readUserId = (token: string): number | undefined => {
		try {
			const payload = jwt.verify(token, secret);

			if (typeof payload === "string" || typeof payload.sub !== "string") {
				return undefined;
			}

			const userId = Number(payload.sub);
			return Number.isInteger(userId) ? userId : undefined;
		} catch {
			return undefined;
		}
	};

	return {
		signAccessToken: (userId) =>
			jwt.sign({ sub: String(userId) }, secret, {
				expiresIn: Math.floor(accessTtlMs / 1000),
			}),

		verifyAccessToken: readUserId,

		signRefreshToken: (userId) =>
			jwt.sign({ sub: String(userId) }, secret, {
				expiresIn: Math.floor(refreshTtlMs / 1000),
				jwtid: randomUUID(),
			}),

		verifyRefreshToken: (token) => readUserId(token) !== undefined,

		hashRefreshToken: (token) =>
			createHash("sha256").update(token).digest("hex"),
	};
}
