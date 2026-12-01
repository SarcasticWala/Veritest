// @generated-by scaffold-modules.mjs
import { Injectable } from '@nestjs/common';
import { IntegrationsRepository } from '../../domain/repositories/integrations.repository';

/** TODO: wire to Prisma (see Connector configuration. Prisma model: IntegrationConnection.) once this module's feature work is scheduled. */
@Injectable()
export class PrismaIntegrationsRepository implements IntegrationsRepository {
  async list(): Promise<unknown[]> {
    return [];
  }
}
