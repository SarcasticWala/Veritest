// @generated-by scaffold-modules.mjs
import { Module } from '@nestjs/common';
import { DefectsController } from './presentation/defects.controller';
import { DefectsService } from './application/services/defects.service';
import { DEFECTS_REPOSITORY } from './domain/repositories/defects.repository';
import { PrismaDefectsRepository } from './infrastructure/persistence/defects.repository';

@Module({
  controllers: [DefectsController],
  providers: [DefectsService, { provide: DEFECTS_REPOSITORY, useClass: PrismaDefectsRepository }],
  exports: [DEFECTS_REPOSITORY],
})
export class DefectsModule {}
