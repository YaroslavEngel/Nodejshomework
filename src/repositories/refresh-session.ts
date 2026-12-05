import type { db as prismaDb } from '../prisma/db.js';
import type { RefreshSession } from '../domain/refresh-session/entity.js';
import type {
  CreateRefreshSessionData,
  RefreshSessionRepository,
} from '../domain/refresh-session/repository.js';

type Db = typeof prismaDb;

export const createRefreshSessionRepository = (db: Db): RefreshSessionRepository => {
  const create = async (data: CreateRefreshSessionData): Promise<RefreshSession> => {
    const row = await db.orm.public.RefreshSession.create({
      tokenHash: data.tokenHash,
      userId: data.userId,
    });

    return { id: row.id, userId: row.userId, tokenHash: row.tokenHash };
  };

  const deleteByTokenHash = async (
    tokenHash: string,
  ): Promise<RefreshSession | undefined> => {
    const row = await db.orm.public.RefreshSession.where({ tokenHash }).delete();

    return row
      ? { id: row.id, userId: row.userId, tokenHash: row.tokenHash }
      : undefined;
  };

  return { create, deleteByTokenHash };
};