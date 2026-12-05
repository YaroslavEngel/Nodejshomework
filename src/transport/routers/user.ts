import { Router } from 'express';
import type { createUserHandler } from '../handlers/user.js';

export const createUserRouter = (
  userHandler: ReturnType<typeof createUserHandler>,
) => {
  const router = Router();

  router.post('/auth/register', userHandler.register);
  router.post('/auth/login', userHandler.login);
  router.post('/auth/refresh', userHandler.refresh);
  router.post('/auth/logout', userHandler.logout);
  router.get('/auth/me', userHandler.me);

  return router;
};