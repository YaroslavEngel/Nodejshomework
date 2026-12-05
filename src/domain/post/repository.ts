import type { CreatePostDto } from "../../dto/post_dto.js";
import type { Post } from "./entity.js";

export interface PostRepository {
	getAll(
		category?: string | undefined,
		take?: number | undefined,
	): Promise<Post[]>;
	getById(id: number): Promise<Post | undefined>;
	addPost(data: CreatePostDto): Promise<Post>;
}
