import { PrismaClient } from '@prisma/client';

// The worker is a plain Node process with no Nest DI container, so this is a simple module-level
// singleton rather than an injectable service.
export const prisma = new PrismaClient();
