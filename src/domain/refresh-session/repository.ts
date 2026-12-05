import type { RefreshSession } from './entity.js';

export interface CreateRefreshSessionData {
  userId: number;
  tokenHash: string;
}

export interface RefreshSessionRepository {
  create(data: CreateRefreshSessionData): Promise<RefreshSession>;
  deleteByTokenHash(tokenHash: string): Promise<RefreshSession | undefined>;
}