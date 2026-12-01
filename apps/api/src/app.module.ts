import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthModule } from './health/health.module';
import { PrismaModule } from './common/database/prisma.module';

import { AuthModule } from './modules/auth';
import { UsersModule } from './modules/users';
import { WorkspacesModule } from './modules/workspaces';
import { ProjectsModule } from './modules/projects';
import { RequirementsModule } from './modules/requirements';
import { SourcesModule } from './modules/sources';
import { AgentsModule } from './modules/agents';
import { AgentRunsModule } from './modules/agent-runs';
import { WorkflowsModule } from './modules/workflows';
import { TestCasesModule } from './modules/test-cases';
import { ExecutionsModule } from './modules/executions';
import { FindingsModule } from './modules/findings';
import { DefectsModule } from './modules/defects';
import { IntegrationsModule } from './modules/integrations';
import { AuditModule } from './modules/audit';
import { ReportsModule } from './modules/reports';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    HealthModule,
    AuthModule,
    UsersModule,
    WorkspacesModule,
    ProjectsModule,
    RequirementsModule,
    SourcesModule,
    AgentsModule,
    AgentRunsModule,
    WorkflowsModule,
    TestCasesModule,
    ExecutionsModule,
    FindingsModule,
    DefectsModule,
    IntegrationsModule,
    AuditModule,
    ReportsModule,
  ],
})
export class AppModule {}
