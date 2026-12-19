import { Router } from "express";
import { ROUTES } from "../../shared/constants/routes.js";
import type { createPostHandler } from "../handlers/post.js";

export function createPostRouter(
	postHandler: ReturnType<typeof createPostHandler>,
) {
	const router = Router();

	router.get(ROUTES.POSTS, postHandler.getPosts);
	router.get(ROUTES.POST_BY_ID, postHandler.getPostById);
	router.post(ROUTES.POSTS, postHandler.createPost);

	return router;
}
