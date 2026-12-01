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
  // explicitly per project once each passes its evaluation gate.
  const mvpAgents = [
    { key: 'requirement_review', name: 'Requirement Review', domain: 'requirements' },
    { key: 'test_case_generation', name: 'Test Case Generation', domain: 'test_design' },
    { key: 'api_contract_analysis', name: 'API Contract Analysis', domain: 'api' },
    { key: 'automation_code_review', name: 'Automation Code Review', domain: 'automation' },
    { key: 'failure_flaky_analysis', name: 'Failure & Flaky Test Analysis', domain: 'execution' },
    { key: 'defect_drafting', name: 'Defect Drafting', domain: 'defects' },
  ] as const;

  for (const agent of mvpAgents) {
    await prisma.agentDefinition.upsert({
      where: { key: agent.key },
      update: {},
      create: {
        key: agent.key,
        name: agent.name,
        version: '0.1.0',
        domain: agent.domain,
        wave: 'mvp',
        inputSchema: {},
        outputSchema: {},
        tools: [],
        modelPolicy: {},
        enabled: false,
      },
    });
  }

  // eslint-disable-next-line no-console
  console.log('Seeded demo workspace/project and the 6 MVP agent definitions (disabled by default).');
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
