// @generated-by scaffold-modules.mjs
import { Injectable } from '@nestjs/common';
import { UsersRepository } from '../../domain/repositories/users.repository';

/** TODO: wire to Prisma (see User identity (delegated to the trusted identity provider — TRD Section 6; no local User table).) once this module's feature work is scheduled. */
@Injectable()
export class PrismaUsersRepository implements UsersRepository {
  async list(): Promise<unknown[]> {
    return [];
  }
}
