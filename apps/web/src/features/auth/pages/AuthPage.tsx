import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function AuthPage(): JSX.Element {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <span className="font-mono text-sm font-medium tracking-[0.15em] text-foreground uppercase">Veritest</span>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to your workspace</p>
        </div>

        <form className="space-y-4 border border-border bg-card p-6">
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" autoComplete="email" disabled placeholder="you@company.com" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" autoComplete="current-password" disabled placeholder="••••••••" />
          </div>
          <Button type="submit" className="w-full" disabled>
            Sign in
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            Authentication isn't wired up yet in this pilot build.
          </p>
        </form>
      </div>
    </div>
  );
}
