// @generated-by scaffold-modules.mjs
import { Module } from '@nestjs/common';
import { UsersController } from './presentation/users.controller';
import { UsersService } from './application/services/users.service';
import { USERS_REPOSITORY } from './domain/repositories/users.repository';
import { PrismaUsersRepository } from './infrastructure/persistence/users.repository';

@Module({
  controllers: [UsersController],
  providers: [UsersService, { provide: USERS_REPOSITORY, useClass: PrismaUsersRepository }],
  exports: [USERS_REPOSITORY],
})
export class UsersModule {}
