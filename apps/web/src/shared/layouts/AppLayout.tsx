import { Link, Outlet } from 'react-router-dom';

const NAV_ITEMS: Array<{ to: string; label: string }> = [
  { to: '/', label: 'Overview' },
  { to: '/workspaces', label: 'Workspaces' },
  { to: '/projects', label: 'Projects' },
  { to: '/requirements', label: 'Requirements' },
  { to: '/test-cases', label: 'Test Management' },
  { to: '/api-workspace', label: 'API Workspace' },
  { to: '/automation', label: 'Automation' },
  { to: '/agent-library', label: 'Agent Library' },
  { to: '/agent-runs', label: 'Agent Runs' },
  { to: '/workflows', label: 'Workflows' },
  { to: '/executions', label: 'Execution & Failures' },
  { to: '/defects', label: 'Defects' },
  { to: '/regression-release', label: 'Regression & Release' },
  { to: '/reports', label: 'Reports' },
  { to: '/integrations', label: 'Integrations' },
  { to: '/settings', label: 'Admin' },
];

export function AppLayout(): JSX.Element {
  return (
    <div className="flex min-h-screen">
      <nav className="w-60 shrink-0 border-r border-slate-200 bg-slate-50 p-4">
        <div className="mb-6 text-lg font-semibold text-slate-900">Veritest</div>
        <ul className="space-y-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className="block rounded px-2 py-1.5 text-sm text-slate-700 hover:bg-slate-200">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}
