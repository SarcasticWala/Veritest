import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  const workspace = await prisma.workspace.upsert({
    where: { id: '00000000-0000-0000-0000-000000000001' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000001',
      name: 'Demo Workspace',
      plan: 'pilot',
    },
  });

  await prisma.project.upsert({
    where: { id: '00000000-0000-0000-0000-000000000002' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000002',
      workspaceId: workspace.id,
      name: 'Demo Project',
    },
  });

  // MVP agent definitions (BRD Section 6 / TRD Section 3) — disabled by default; enable
  // explicitly per project once each passes its evaluation gate. requirement_review is the first
  // fully-built capability, so it's seeded already enabled with its real I/O schemas.
  const mvpAgents = [
    {
      key: 'requirement_review',
      name: 'Requirement Review',
      domain: 'requirements',
      inputSchema: {
        type: 'object',
        required: ['requirementId'],
        properties: { requirementId: { type: 'string', format: 'uuid' } },
      },
      outputSchema: {
        type: 'object',
        required: ['findings', 'summary'],
        properties: {
          findings: {
            type: 'array',
            items: {
              type: 'object',
              required: ['category', 'description'],
              properties: {
                category: { type: 'string' },
                severity: { type: 'string', enum: ['low', 'medium', 'high'] },
                description: { type: 'string' },
                confidence: { type: 'number', minimum: 0, maximum: 1 },
                sourceRefs: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: { sourceId: { type: 'string' }, locator: { type: 'string' } },
                  },
                },
              },
            },
          },
          summary: { type: 'string' },
        },
      },
      enabled: true,
    },
    {
      key: 'test_case_generation',
      name: 'Test Case Generation',
      domain: 'test_design',
      inputSchema: {
        type: 'object',
        required: ['requirementId'],
        properties: { requirementId: { type: 'string', format: 'uuid' } },
      },
      outputSchema: {
        type: 'object',
        required: ['testCases', 'summary'],
        properties: {
          testCases: {
            type: 'array',
            items: {
              type: 'object',
              required: ['title', 'steps', 'expectedResults', 'priority'],
              properties: {
                title: { type: 'string' },
                preconditions: { type: 'string' },
                steps: { type: 'array', items: { type: 'string' } },
                expectedResults: { type: 'array', items: { type: 'string' } },
                priority: { type: 'string', enum: ['low', 'medium', 'high'] },
              },
            },
          },
          summary: { type: 'string' },
        },
      },
      enabled: true,
    },
    {
      key: 'api_contract_analysis',
      name: 'API Contract Analysis',
      domain: 'api',
      inputSchema: {
        type: 'object',
        required: ['specTitle', 'spec'],
        properties: {
          specTitle: { type: 'string' },
          spec: { type: 'object' },
          previousSpec: { type: 'object' },
        },
      },
      outputSchema: {
        type: 'object',
        required: ['findings', 'summary'],
        properties: {
          findings: {
            type: 'array',
            items: {
              type: 'object',
              required: ['category', 'description'],
              properties: {
                category: { type: 'string' },
                severity: { type: 'string', enum: ['low', 'medium', 'high'] },
                description: { type: 'string' },
                confidence: { type: 'number', minimum: 0, maximum: 1 },
                sourceRefs: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: { sourceId: { type: 'string' }, locator: { type: 'string' } },
                  },
                },
              },
            },
          },
          summary: { type: 'string' },
        },
      },
      enabled: true,
    },
    {
      key: 'automation_code_review',
      name: 'Automation Code Review',
      domain: 'automation',
      inputSchema: {},
      outputSchema: {},
      enabled: false,
    },
    {
      key: 'failure_flaky_analysis',
      name: 'Failure & Flaky Test Analysis',
      domain: 'execution',
      inputSchema: {},
      outputSchema: {},
      enabled: false,
    },
    {
      key: 'defect_drafting',
      name: 'Defect Drafting',
      domain: 'defects',
      inputSchema: {},
      outputSchema: {},
      enabled: false,
    },
  ] as const;

  for (const agent of mvpAgents) {
    await prisma.agentDefinition.upsert({
      where: { key: agent.key },
      update: {
        inputSchema: agent.inputSchema,
        outputSchema: agent.outputSchema,
        enabled: agent.enabled,
      },
      create: {
        key: agent.key,
        name: agent.name,
        version: '0.1.0',
        domain: agent.domain,
        wave: 'mvp',
        inputSchema: agent.inputSchema,
        outputSchema: agent.outputSchema,
        tools: [],
        modelPolicy: {},
        enabled: agent.enabled,
      },
    });
  }

  // eslint-disable-next-line no-console
  console.log('Seeded demo workspace/project and the 6 MVP agent definitions (requirement_review enabled).');
}

main()
  .catch((err) => {
    // eslint-disable-next-line no-console
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
