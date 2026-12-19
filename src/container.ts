import type { Config } from "./config.js";
import { createPasswordHasher } from "./lib/password.js";
import { createTokenService } from "./lib/token.js";
import { createDb } from "./prisma/db.js";
import { createCategoryRepository } from "./repositories/category.js";
import { createPostRepository } from "./repositories/post.js";
import { createRefreshSessionRepository } from "./repositories/refresh-session.js";
import { createUserRepository } from "./repositories/user.js";
import { createAuthService } from "./services/auth/auth.js";
import { createCategoryService } from "./services/category.js";
import { createPostService } from "./services/post.js";
import { createAuthHandlers } from "./transport/handlers/auth.js";
import { createCategoryHandler } from "./transport/handlers/category.js";
import { createPostHandler } from "./transport/handlers/post.js";
import { createRequireAuth } from "./transport/middlewares/require-auth.js";
import { createAuthRouter } from "./transport/routers/auth.js";
import { createCategoryRouter } from "./transport/routers/category.js";
import { createPostRouter } from "./transport/routers/post.js";

export function createContainer(config: Config) {
	const db = createDb(config.databaseUrl);

	const posts = createPostRepository(db);
	const categories = createCategoryRepository(db);
	const users = createUserRepository(db);
	const sessions = createRefreshSessionRepository(db);

	const passwords = createPasswordHasher(config.passwordPepper);
	const tokens = createTokenService(config.jwt);

	const auth = createAuthService({ users, sessions, passwords, tokens });
	const requireAuth = createRequireAuth(tokens);

	return {
		routers: {
			posts: createPostRouter(
				createPostHandler(createPostService(posts, categories, users)),
			),
			categories: createCategoryRouter(
				createCategoryHandler(createCategoryService(categories)),
			),
			auth: createAuthRouter(createAuthHandlers(auth), requireAuth),
		},
	};
}
