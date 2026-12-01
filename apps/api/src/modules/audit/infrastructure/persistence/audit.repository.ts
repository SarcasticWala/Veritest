// @generated-by scaffold-modules.mjs
import { Injectable } from '@nestjs/common';
import { AuditRepository } from '../../domain/repositories/audit.repository';

/** TODO: wire to Prisma (see Audit event log. Prisma model: AuditEvent.) once this module's feature work is scheduled. */
@Injectable()
export class PrismaAuditRepository implements AuditRepository {
  async list(): Promise<unknown[]> {
    return [];
  }
}
