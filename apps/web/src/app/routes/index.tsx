// @generated-by scaffold-features.mjs
import { Routes, Route } from 'react-router-dom';
import { AppLayout } from '../../shared/layouts/AppLayout';
import { AuthPage } from '../../features/auth';
import { WorkspacesPage } from '../../features/workspaces';
import { ProjectsPage } from '../../features/projects';
import { RequirementsPage } from '../../features/requirements';
import { TestCasesPage } from '../../features/test-cases';
import { ApiWorkspacePage } from '../../features/api-workspace';
import { AutomationPage } from '../../features/automation';
import { AgentLibraryPage } from '../../features/agent-library';
import { AgentRunsPage } from '../../features/agent-runs';
import { WorkflowsPage } from '../../features/workflows';
import { ExecutionsPage } from '../../features/executions';
import { DefectsPage } from '../../features/defects';
import { RegressionReleasePage } from '../../features/regression-release';
import { IntegrationsPage } from '../../features/integrations';
import { ReportsPage } from '../../features/reports';
import { SettingsPage } from '../../features/settings';

export function AppRoutes(): JSX.Element {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<WorkspacesPage />} />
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
  );
}
