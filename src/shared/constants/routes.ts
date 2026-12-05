export const ROUTES = {
	POSTS: "/posts",
	POST_BY_ID: "/posts/:id",
	CATEGORIES: "/categories",
	CATEGORY_BY_ID: "/categories/:id",
	AUTH: {
		REGISTER: "/auth/register",
		LOGIN: "/auth/login",
		REFRESH: "/auth/refresh",
		LOGOUT: "/auth/logout",
		ME: "/auth/me",
	},
} as const;
