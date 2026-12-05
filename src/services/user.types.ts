import type { PublicUser } from '../domain/user/entity.js';
import type { RegisterDto, LoginDto } from '../dto/user_dto.js';

export interface PasswordHasher {
  hash(password: string): Promise<string>;
  verify(hash: string, password: string): Promise<boolean>;
}

export interface TokenSign {
  signAccessToken(userId: number): string;
  verifyAccessToken(token: string): number | undefined;
  signRefreshToken(userId: number): string;
  verifyRefreshToken(token: string): boolean;
  hashRefreshToken(token: string): string;
}

export interface AuthResult {
  user: PublicUser;
  accessToken: string;
  refreshToken: string;
}

export interface UserService {
  register(input: RegisterDto): Promise<PublicUser>;
  login(input: LoginDto): Promise<AuthResult>;
  refresh(refreshToken: string): Promise<AuthResult>;
  logout(refreshToken: string): Promise<void>;
  getMe(accessToken: string): Promise<PublicUser>;
}