import { Outlet } from 'react-router-dom';
import { BottomNav } from '../ui';

export function AppShell() {
  return (
    <div className="min-h-dvh bg-bg pb-24">
      <Outlet />
      <BottomNav />
    </div>
  );
}
