import type { User } from '../domain/user/entity.js';
import type { UserRepository } from '../domain/user/repository.js';
import type { RefreshSessionRepository } from '../domain/refresh-session/repository.js';
import type { UserService, PasswordHasher, TokenSign } from './user.types.js';
import { UnauthorizedError } from '../domain/errors.js';

export const createUserService = (
  repository: UserRepository,
  refreshSessionRepository: RefreshSessionRepository,
  passwordHasher: PasswordHasher,
  tokenSign: TokenSign,
): UserService => {
  const issueTokens = async (user: User) => {
    const accessToken = tokenSign.signAccessToken(user.id);
    const refreshToken = tokenSign.signRefreshToken(user.id);

    await refreshSessionRepository.create({
      userId: user.id,
      tokenHash: tokenSign.hashRefreshToken(refreshToken),
    });

    return {
      user: { id: user.id, email: user.email },
      accessToken,
      refreshToken,
    };
  };

  return {
    async register(input) {
      const email = input.email.trim().toLowerCase();
      const passwordHash = await passwordHasher.hash(input.password);
      const user = await repository.createUser({ email, passwordHash });

      return {
        id: user.id,
        email: user.email,
      };
    },

    async login(input) {
      const email = input.email.trim().toLowerCase();
      const user = await repository.getByEmail(email);

      if (!user || !(await passwordHasher.verify(user.passwordHash, input.password))) {
        throw new UnauthorizedError('Invalid email or password');
      }

      return issueTokens(user);
    },

    async refresh(refreshToken) {
      if (!tokenSign.verifyRefreshToken(refreshToken)) {
        throw new UnauthorizedError('Invalid refresh token');
      }

      const session = await refreshSessionRepository.deleteByTokenHash(
        tokenSign.hashRefreshToken(refreshToken),
      );

      if (!session) {
        throw new UnauthorizedError('Invalid refresh token');
      }

      const user = await repository.getById(session.userId);

      if (!user) {
        throw new UnauthorizedError('Invalid refresh token');
      }

      return issueTokens(user);
    },

    async logout(refreshToken) {
      await refreshSessionRepository.deleteByTokenHash(
        tokenSign.hashRefreshToken(refreshToken),
      );
    },
    async getMe(accessToken) {
      const userId = tokenSign.verifyAccessToken(accessToken);

      if (userId === undefined) {
        throw new UnauthorizedError('Invalid access token');
      }

      const user = await repository.getById(userId);

      if (!user) {
        throw new UnauthorizedError('Invalid access token');
      }

      return { id: user.id, email: user.email };
    },
  };
};