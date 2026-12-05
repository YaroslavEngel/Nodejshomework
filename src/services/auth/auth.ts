import { UnauthorizedError } from "../../domain/errors.js";
import type { PublicUser, User } from "../../domain/user/entity.js";
import type { AuthDeps, AuthResult, AuthService } from "./auth.types.js";

export function createAuthService(deps: AuthDeps): AuthService {
	const { users, sessions, passwords, tokens } = deps;

	const toPublicUser = (user: User): PublicUser => ({
		id: user.id,
		email: user.email,
	});

	// Видає пару токенів і зберігає хеш refresh-токена як нову сесію
	const issueTokens = async (user: User): Promise<AuthResult> => {
		const accessToken = tokens.signAccessToken(user.id);
		const refreshToken = tokens.signRefreshToken(user.id);

		await sessions.create({
			userId: user.id,
			tokenHash: tokens.hashRefreshToken(refreshToken),
		});

		return { user: toPublicUser(user), accessToken, refreshToken };
	};

	return {
		async register(input) {
			const email = input.email.trim().toLowerCase();
			const passwordHash = await passwords.hash(input.password);
			const user = await users.createUser({ email, passwordHash });

			return toPublicUser(user);
		},

		async login(input) {
			const email = input.email.trim().toLowerCase();
			const user = await users.getByEmail(email);

			if (
				!user ||
				!(await passwords.verify(user.passwordHash, input.password))
			) {
				throw new UnauthorizedError("Invalid email or password");
			}

			return issueTokens(user);
		},

		async refresh(refreshToken) {
			if (!tokens.verifyRefreshToken(refreshToken)) {
				throw new UnauthorizedError("Invalid refresh token");
			}

			const session = await sessions.deleteByTokenHash(
				tokens.hashRefreshToken(refreshToken),
			);

			if (!session) {
				throw new UnauthorizedError("Invalid refresh token");
			}

			const user = await users.getById(session.userId);

			if (!user) {
				throw new UnauthorizedError("Invalid refresh token");
			}

			return issueTokens(user);
		},

		async logout(refreshToken) {
			await sessions.deleteByTokenHash(tokens.hashRefreshToken(refreshToken));
		},

		async getMe(userId) {
			const user = await users.getById(userId);

			if (!user) {
				throw new UnauthorizedError("Invalid access token");
			}

			return toPublicUser(user);
		},
	};
}
