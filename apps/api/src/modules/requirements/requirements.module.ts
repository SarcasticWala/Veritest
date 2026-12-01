import { Module } from '@nestjs/common';
import { RequirementsController } from './presentation/requirements.controller';
import { CreateRequirementUseCase } from './application/use-cases/create-requirement.use-case';
import { GetRequirementUseCase } from './application/use-cases/get-requirement.use-case';
import { ListRequirementsUseCase } from './application/use-cases/list-requirements.use-case';
import { REQUIREMENTS_REPOSITORY } from './domain/repositories/requirements.repository';
import { PrismaRequirementsRepository } from './infrastructure/persistence/requirements.repository';

@Module({
  controllers: [RequirementsController],
  providers: [
    CreateRequirementUseCase,
    GetRequirementUseCase,
    ListRequirementsUseCase,
    { provide: REQUIREMENTS_REPOSITORY, useClass: PrismaRequirementsRepository },
  ],
  exports: [REQUIREMENTS_REPOSITORY],
})
export class RequirementsModule {}
