import { lazy, Suspense, type ComponentType } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppLayout } from '../../shared/layouts/AppLayout';

function namedLazy<T extends Record<PropertyKey, unknown>, K extends keyof T>(
  factory: () => Promise<T>,
  name: K,
): React.LazyExoticComponent<ComponentType> {
  return lazy(() => factory().then((module) => ({ default: module[name] as ComponentType })));
}

const AuthPage = namedLazy(() => import('../../features/auth'), 'AuthPage');
const OverviewPage = namedLazy(() => import('../../features/overview'), 'OverviewPage');
const WorkspacesPage = namedLazy(() => import('../../features/workspaces'), 'WorkspacesPage');
const ProjectsPage = namedLazy(() => import('../../features/projects'), 'ProjectsPage');
const RequirementsPage = namedLazy(() => import('../../features/requirements'), 'RequirementsPage');
const TestCasesPage = namedLazy(() => import('../../features/test-cases'), 'TestCasesPage');
const ApiWorkspacePage = namedLazy(() => import('../../features/api-workspace'), 'ApiWorkspacePage');
const AutomationPage = namedLazy(() => import('../../features/automation'), 'AutomationPage');
const AgentLibraryPage = namedLazy(() => import('../../features/agent-library'), 'AgentLibraryPage');
const AgentRunsPage = namedLazy(() => import('../../features/agent-runs'), 'AgentRunsPage');
const WorkflowsPage = namedLazy(() => import('../../features/workflows'), 'WorkflowsPage');
const ExecutionsPage = namedLazy(() => import('../../features/executions'), 'ExecutionsPage');
const DefectsPage = namedLazy(() => import('../../features/defects'), 'DefectsPage');
const RegressionReleasePage = namedLazy(() => import('../../features/regression-release'), 'RegressionReleasePage');
const IntegrationsPage = namedLazy(() => import('../../features/integrations'), 'IntegrationsPage');
const ReportsPage = namedLazy(() => import('../../features/reports'), 'ReportsPage');
const SettingsPage = namedLazy(() => import('../../features/settings'), 'SettingsPage');

function RouteFallback(): JSX.Element {
  return <p className="p-8 text-sm text-muted-foreground">Loading…</p>;
}

export function AppRoutes(): JSX.Element {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<OverviewPage />} />
          <Route path="/workspaces" element={<WorkspacesPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/requirements" element={<RequirementsPage />} />
          <Route path="/test-cases" element={<TestCasesPage />} />
          <Route path="/api-workspace" element={<ApiWorkspacePage />} />
          <Route path="/automation" element={<AutomationPage />} />
          <Route path="/agent-library" element={<AgentLibraryPage />} />
          <Route path="/agent-runs" element={<AgentRunsPage />} />
          <Route path="/workflows" element={<WorkflowsPage />} />
          <Route path="/executions" element={<ExecutionsPage />} />
          <Route path="/defects" element={<DefectsPage />} />
          <Route path="/regression-release" element={<RegressionReleasePage />} />
          <Route path="/integrations" element={<IntegrationsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
        <Route path="/login" element={<AuthPage />} />
      </Routes>
    </Suspense>
  );
}
