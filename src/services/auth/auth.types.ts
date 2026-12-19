import type { RefreshSessionRepository } from "../../domain/refresh-session/repository.js";
import type { PublicUser } from "../../domain/user/entity.js";
import type { UserRepository } from "../../domain/user/repository.js";
import type { LoginDto, RegisterDto } from "../../dto/user_dto.js";
import type { PasswordHasher } from "../../lib/password.js";
import type { TokenService } from "../../lib/token.js";

export interface AuthTokens {
	accessToken: string;
	refreshToken: string;
}

export interface AuthResult extends AuthTokens {
	user: PublicUser;
}

export interface AuthDeps {
	users: UserRepository;
	sessions: RefreshSessionRepository;
	passwords: PasswordHasher;
	tokens: TokenService;
}

export interface AuthService {
	register(input: RegisterDto): Promise<PublicUser>;
	login(input: LoginDto): Promise<AuthResult>;
	refresh(refreshToken: string): Promise<AuthResult>;
	logout(refreshToken: string): Promise<void>;
	getMe(userId: number): Promise<PublicUser>;
}
