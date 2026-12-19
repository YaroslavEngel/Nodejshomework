export class AppError extends Error {
	readonly statusCode: number;
	readonly errors: string[] | undefined;

	constructor(message: string, statusCode: number, errors?: string[]) {
		super(message);
		this.name = new.target.name;
		this.statusCode = statusCode;
		this.errors = errors;
	}
}

export class ValidationError extends AppError {
	constructor(errors: string[], message = "Validation error") {
		super(message, 422, errors);
	}
}

export class UnauthorizedError extends AppError {
	constructor(message = "Not authenticated") {
		super(message, 401);
	}
}

export class ForbiddenError extends AppError {
	constructor(message = "Forbidden") {
		super(message, 403);
	}
}

export class NotFoundError extends AppError {
	constructor(message = "Not found") {
		super(message, 404);
	}
}

export class ConflictError extends AppError {
	constructor(message = "Conflict") {
		super(message, 409);
	}
}
