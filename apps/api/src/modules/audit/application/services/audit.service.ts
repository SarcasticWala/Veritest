// @generated-by scaffold-modules.mjs
import { Inject, Injectable } from '@nestjs/common';
import { AUDIT_REPOSITORY, AuditRepository } from '../../domain/repositories/audit.repository';

@Injectable()
export class AuditService {
  constructor(@Inject(AUDIT_REPOSITORY) private readonly repo: AuditRepository) {}

  async list(): Promise<unknown[]> {
    return this.repo.list();
  }
}
