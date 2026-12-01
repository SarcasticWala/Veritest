#!/usr/bin/env node
// Generates one placeholder page per PRD information-architecture screen, including the two
// folders missing from the first folder-structure draft (api-workspace, automation) and
// regression-release, per the TRD correction. Also writes the route table that wires them.
//
// Usage: node scripts/scaffold-features.mjs

import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..', 'apps', 'web', 'src', 'features');
const routesDir = join(__dirname, '..', 'apps', 'web', 'src', 'app', 'routes');
const MARKER = '// @generated-by scaffold-features.mjs';
const FORCE = process.argv.includes('--force');

const features = [
  { slug: 'auth', title: 'Authentication', path: '/login' },
  { slug: 'workspaces', title: 'Workspaces', path: '/workspaces' },
  { slug: 'projects', title: 'Projects', path: '/projects' },
  { slug: 'requirements', title: 'Requirements', path: '/requirements' },
  { slug: 'test-cases', title: 'Test Management', path: '/test-cases' },
  { slug: 'api-workspace', title: 'API Workspace', path: '/api-workspace' },
  { slug: 'automation', title: 'Automation', path: '/automation' },
  { slug: 'agent-library', title: 'Agent Library', path: '/agent-library' },
  { slug: 'agent-runs', title: 'Agent Runs', path: '/agent-runs' },
  { slug: 'workflows', title: 'Workflows', path: '/workflows' },
  { slug: 'executions', title: 'Execution & Failures', path: '/executions' },
  { slug: 'defects', title: 'Defects', path: '/defects' },
  { slug: 'regression-release', title: 'Regression & Release', path: '/regression-release' },
  { slug: 'integrations', title: 'Integrations', path: '/integrations' },
  { slug: 'reports', title: 'Reports', path: '/reports' },
  { slug: 'settings', title: 'Admin', path: '/settings' },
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

for (const f of features) {
  const pascal = toPascalCase(f.slug);
  const dir = join(root, f.slug);
  mkdirSync(join(dir, 'pages'), { recursive: true });
  mkdirSync(join(dir, 'components'), { recursive: true });
  mkdirSync(join(dir, 'hooks'), { recursive: true });

  writeIfAllowed(
    join(dir, 'pages', `${pascal}Page.tsx`),
    `${MARKER}
export function ${pascal}Page(): JSX.Element {
  return (
    <div>
      <h1 className="text-xl font-semibold text-slate-900">${f.title}</h1>
      <p className="mt-2 text-sm text-slate-500">
        Placeholder screen — see the PRD's information architecture (Section 2) for this area's intended
        primary screens, and the TRD's implementation sequence (Section 11) for when this gets built out.
      </p>
    </div>
  );
}
`,
  );

  writeIfAllowed(join(dir, 'index.ts'), `${MARKER}\nexport * from './pages/${pascal}Page';\n`);
}

const routesContent = `${MARKER}
import { Routes, Route } from 'react-router-dom';
import { AppLayout } from '../../shared/layouts/AppLayout';
${features.map((f) => `import { ${toPascalCase(f.slug)}Page } from '../../features/${f.slug}';`).join('\n')}

export function AppRoutes(): JSX.Element {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<${toPascalCase(features[1].slug)}Page />} />
${features
  .filter((f) => f.slug !== 'auth')
  .map((f) => `        <Route path="${f.path}" element={<${toPascalCase(f.slug)}Page />} />`)
  .join('\n')}
      </Route>
      <Route path="/login" element={<AuthPage />} />
    </Routes>
  );
}
`;

mkdirSync(routesDir, { recursive: true });
writeIfAllowed(join(routesDir, 'index.tsx'), routesContent);

console.log(`\nGenerated ${features.length} feature placeholders + route table.`);
