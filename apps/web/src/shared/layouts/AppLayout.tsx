import { useEffect, useState } from 'react';
import { BarChart3, Bot, ClipboardList, Home, Menu, X } from 'lucide-react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { cn } from '@/lib/utils';

interface NavGroup {
  id: string;
  label: string;
  icon: typeof Home;
  items: Array<{ to: string; label: string }>;
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'workspace',
    label: 'Workspace',
    icon: Home,
    items: [
      { to: '/', label: 'Overview' },
      { to: '/workspaces', label: 'Workspaces' },
      { to: '/projects', label: 'Projects' },
    ],
  },
  {
    id: 'qa-lifecycle',
    label: 'QA Lifecycle',
    icon: ClipboardList,
    items: [
      { to: '/requirements', label: 'Requirements' },
      { to: '/test-cases', label: 'Test Management' },
      { to: '/api-workspace', label: 'API Workspace' },
      { to: '/automation', label: 'Automation' },
      { to: '/executions', label: 'Execution & Failures' },
      { to: '/defects', label: 'Defects' },
      { to: '/regression-release', label: 'Regression & Release' },
    ],
  },
  {
    id: 'agents',
    label: 'Agents',
    icon: Bot,
    items: [
      { to: '/agent-library', label: 'Agent Library' },
      { to: '/agent-runs', label: 'Agent Runs' },
      { to: '/workflows', label: 'Workflows' },
    ],
  },
  {
    id: 'insights-admin',
    label: 'Insights & Admin',
    icon: BarChart3,
    items: [
      { to: '/reports', label: 'Reports' },
      { to: '/integrations', label: 'Integrations' },
      { to: '/settings', label: 'Admin' },
    ],
  },
];

function activeGroupId(pathname: string): string {
  const match = NAV_GROUPS.find((group) =>
    group.items.some((item) => (item.to === '/' ? pathname === '/' : pathname.startsWith(item.to))),
  );
  return match?.id ?? NAV_GROUPS[0].id;
}

function NavContent({ onNavigate }: { onNavigate?: () => void }) {
  const location = useLocation();
  const [openGroups, setOpenGroups] = useState<string[]>(() => [activeGroupId(location.pathname)]);

  // Each group opens/closes independently; a route change only ensures the group containing
  // the new active route is open — it never closes groups the user already opened.
  useEffect(() => {
    const current = activeGroupId(location.pathname);
    setOpenGroups((prev) => (prev.includes(current) ? prev : [...prev, current]));
  }, [location.pathname]);

  return (
    <Accordion type="multiple" value={openGroups} onValueChange={setOpenGroups}>
      {NAV_GROUPS.map((group) => {
        const Icon = group.icon;
        return (
          <AccordionItem key={group.id} value={group.id} className="border-border">
            <AccordionTrigger className="rounded-none px-4 text-xs font-medium tracking-wide text-muted-foreground uppercase hover:bg-muted hover:no-underline focus-visible:ring-0">
              <span className="flex items-center gap-2">
                <Icon className="size-3.5" aria-hidden />
                {group.label}
              </span>
            </AccordionTrigger>
            <AccordionContent className="px-0 pt-0 pb-1 [&_a]:no-underline!">
              <ul>
                {group.items.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={onNavigate}
                      className={({ isActive }) =>
                        cn(
                          'block border-l-2 border-transparent py-1.5 pr-4 pl-9 text-sm text-muted-foreground no-underline transition-colors hover:border-border hover:bg-muted hover:text-foreground',
                          isActive && 'border-l-foreground bg-muted font-medium text-foreground',
                        )
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}

export function AppLayout(): JSX.Element {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileNavOpen(false);
  }, [location.pathname]);

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <header className="flex h-12 shrink-0 items-center justify-between border-b border-border bg-card px-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="-ml-1 p-1 text-foreground md:hidden"
            aria-label={mobileNavOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen((open) => !open)}
          >
            {mobileNavOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
          <span className="font-mono text-sm font-medium tracking-[0.15em] text-foreground uppercase">Veritest</span>
        </div>
        <span className="text-xs text-muted-foreground">Demo Workspace</span>
      </header>

      <div className="relative flex flex-1 overflow-hidden">
        {/* Desktop: its own independently scrolling column, separate from the content scroll. */}
        <nav className="hidden w-56 shrink-0 overflow-y-auto border-r border-border bg-card md:block">
          <NavContent />
        </nav>

        {mobileNavOpen && (
          <div className="fixed inset-0 top-12 z-40 md:hidden">
            <button
              type="button"
              className="absolute inset-0 bg-foreground/20"
              aria-label="Close navigation"
              onClick={() => setMobileNavOpen(false)}
            />
            <nav className="relative h-full w-64 max-w-[80vw] overflow-y-auto border-r border-border bg-card">
              <NavContent onNavigate={() => setMobileNavOpen(false)} />
            </nav>
          </div>
        )}

        {/* The right page: its own independently scrolling column. */}
        <main className="min-w-0 flex-1 overflow-y-auto bg-background p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
