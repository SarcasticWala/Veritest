#!/usr/bin/env node
// Generates the lightweight 14 backend modules that mirror apps/api/src/modules/agents'
// Clean Architecture shape (presentation / application / domain / infrastructure), per the
// TRD correction: every module gets the same shape, not just agents — but these 14 stay
// minimal stubs until their feature work is scheduled (TRD Section 11 implementation sequence).
//
// Usage: node scripts/scaffold-modules.mjs
// Safe to re-run: it will NOT overwrite a file that already has real content beyond the
// generated marker comment, unless --force is passed.

import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..', 'apps', 'api', 'src', 'modules');
const FORCE = process.argv.includes('--force');
const MARKER = '// @generated-by scaffold-modules.mjs';

const modules = [
  { name: 'users', note: 'User identity (delegated to the trusted identity provider — TRD Section 6; no local User table).' },
  { name: 'workspaces', note: 'Workspace + membership. Prisma model: Workspace / WorkspaceMember.' },
  { name: 'projects', note: 'Project + membership. Prisma model: Project / ProjectMember.' },
  { name: 'requirements', note: 'Requirement storage/review. Prisma model: Requirement.' },
  { name: 'sources', note: 'Uploaded source artifacts + chunks. Prisma model: SourceArtifact / DocumentChunk.' },
  { name: 'agent-runs', note: 'Agent run + step tracking. Prisma model: AgentRun / AgentRunStep.' },
  { name: 'workflows', note: 'Workflow definitions chaining agents. Prisma model: WorkflowDefinition.' },
  { name: 'test-cases', note: 'Test case storage. Prisma model: TestCase.' },
  { name: 'executions', note: 'Imported/connected execution runs. Prisma model: ExecutionRun / TestResult.' },
  { name: 'findings', note: 'Shared Finding table across API/code/requirement findings — do not split per domain (TRD correction).' },
  { name: 'defects', note: 'Defect drafts. Prisma model: DefectDraft.' },
  { name: 'integrations', note: 'Connector configuration. Prisma model: IntegrationConnection.' },
  { name: 'audit', note: 'Audit event log. Prisma model: AuditEvent.' },
  { name: 'reports', note: 'Cross-entity QA reporting/aggregation — no dedicated table; reads from the modules above.' },
];

function toPascalCase(kebab) {
  return kebab.split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join('');
}

function writeIfAllowed(path, content) {
  if (existsSync(path) && !FORCE) {
    const existing = readFileSync(path, 'utf8');
    if (!existing.startsWith(MARKER)) {
      console.log(`skip (hand-edited): ${path}`);
      return;
    }
  }
  writeFileSync(path, content, 'utf8');
  console.log(`wrote: ${path}`);
}

for (const mod of modules) {
  const pascal = toPascalCase(mod.name);
  const dir = join(root, mod.name);

  for (const sub of [
    'presentation',
    'application/use-cases',
    'application/services',
    'application/interfaces',
    'domain/entities',
    'domain/repositories',
    'infrastructure/persistence',
  ]) {
    mkdirSync(join(dir, sub), { recursive: true });
  }

  writeIfAllowed(
    join(dir, 'domain', 'repositories', `${mod.name}.repository.ts`),
    `${MARKER}
// ${mod.note}
// Stub only — see apps/api/src/modules/agents for the full Clean Architecture reference pattern.

export const ${pascal.toUpperCase()}_REPOSITORY = Symbol('${pascal.toUpperCase()}_REPOSITORY');

export interface ${pascal}Repository {
  list(): Promise<unknown[]>;
}
`,
  );

  writeIfAllowed(
    join(dir, 'infrastructure', 'persistence', `${mod.name}.repository.ts`),
    `${MARKER}
import { Injectable } from '@nestjs/common';
import { ${pascal}Repository } from '../../domain/repositories/${mod.name}.repository';

/** TODO: wire to Prisma (see ${mod.note}) once this module's feature work is scheduled. */
@Injectable()
export class Prisma${pascal}Repository implements ${pascal}Repository {
  async list(): Promise<unknown[]> {
    return [];
  }
}
`,
  );

  writeIfAllowed(
    join(dir, 'application', 'services', `${mod.name}.service.ts`),
    `${MARKER}
import { Inject, Injectable } from '@nestjs/common';
import { ${pascal.toUpperCase()}_REPOSITORY, ${pascal}Repository } from '../../domain/repositories/${mod.name}.repository';

@Injectable()
export class ${pascal}Service {
  constructor(@Inject(${pascal.toUpperCase()}_REPOSITORY) private readonly repo: ${pascal}Repository) {}

  async list(): Promise<unknown[]> {
    return this.repo.list();
  }
}
`,
  );

  writeIfAllowed(
    join(dir, 'presentation', `${mod.name}.controller.ts`),
    `${MARKER}
import { Controller, Get } from '@nestjs/common';
import { ${pascal}Service } from '../application/services/${mod.name}.service';

@Controller('${mod.name}')
export class ${pascal}Controller {
  constructor(private readonly service: ${pascal}Service) {}

  @Get()
  async list(): Promise<{ items: unknown[] }> {
    return { items: await this.service.list() };
  }
}
`,
  );

  writeIfAllowed(
    join(dir, `${mod.name}.module.ts`),
    `${MARKER}
import { Module } from '@nestjs/common';
import { ${pascal}Controller } from './presentation/${mod.name}.controller';
import { ${pascal}Service } from './application/services/${mod.name}.service';
import { ${pascal.toUpperCase()}_REPOSITORY } from './domain/repositories/${mod.name}.repository';
import { Prisma${pascal}Repository } from './infrastructure/persistence/${mod.name}.repository';

@Module({
  controllers: [${pascal}Controller],
  providers: [${pascal}Service, { provide: ${pascal.toUpperCase()}_REPOSITORY, useClass: Prisma${pascal}Repository }],
  exports: [${pascal.toUpperCase()}_REPOSITORY],
})
export class ${pascal}Module {}
`,
  );

  writeIfAllowed(join(dir, 'index.ts'), `${MARKER}\nexport * from './${mod.name}.module';\n`);
}

console.log(`\nGenerated ${modules.length} lightweight modules. Re-run with --force to regenerate stubs you haven't hand-edited.`);
