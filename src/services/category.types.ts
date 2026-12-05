import type { Category } from "../domain/category/entity.js";
import type { ConflictError, NotFoundError } from "../domain/errors.js";
import type { CreateCategoryDto } from "../dto/category_dto.js";

export interface CategoryService {
	getCategories(): Promise<Category[]>;
	getCategory(id: number): Promise<Category>;
	createCategory(data: CreateCategoryDto): Promise<Category>;
	NotFoundError: typeof NotFoundError;
	ConflictError: typeof ConflictError;
}
