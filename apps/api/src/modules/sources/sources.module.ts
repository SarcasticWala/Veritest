// @generated-by scaffold-modules.mjs
import { Module } from '@nestjs/common';
import { SourcesController } from './presentation/sources.controller';
import { SourcesService } from './application/services/sources.service';
import { SOURCES_REPOSITORY } from './domain/repositories/sources.repository';
import { PrismaSourcesRepository } from './infrastructure/persistence/sources.repository';

@Module({
  controllers: [SourcesController],
  providers: [SourcesService, { provide: SOURCES_REPOSITORY, useClass: PrismaSourcesRepository }],
  exports: [SOURCES_REPOSITORY],
})
export class SourcesModule {}
