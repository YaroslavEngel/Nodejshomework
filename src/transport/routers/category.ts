import { Router } from "express";
import { ROUTES } from "../../shared/constants/routes.js";
import type { createCategoryHandler } from "../handlers/category.js";

export function createCategoryRouter(
	categoryHandler: ReturnType<typeof createCategoryHandler>,
) {
	const router = Router();

	router.get(ROUTES.CATEGORIES, categoryHandler.getCategories);
	router.get(ROUTES.CATEGORY_BY_ID, categoryHandler.getCategoryById);
	router.post(ROUTES.CATEGORIES, categoryHandler.createCategory);

	return router;
}
