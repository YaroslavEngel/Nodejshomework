import { Router } from "express";
import { ROUTES } from "../../shared/constants/routes.js";
import type { createAuthHandlers } from "../handlers/auth.js";
import type { createRequireAuth } from "../middlewares/require-auth.js";

export function createAuthRouter(
	handlers: ReturnType<typeof createAuthHandlers>,
	requireAuth: ReturnType<typeof createRequireAuth>,
) {
	const router = Router();

	router.post(ROUTES.AUTH.REGISTER, handlers.register);
	router.post(ROUTES.AUTH.LOGIN, handlers.login);
	router.post(ROUTES.AUTH.REFRESH, handlers.refresh);
	router.post(ROUTES.AUTH.LOGOUT, handlers.logout);
	router.get(ROUTES.AUTH.ME, requireAuth, handlers.me);

	return router;
}
