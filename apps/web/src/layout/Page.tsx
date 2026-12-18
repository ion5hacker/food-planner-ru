import type { ReactNode } from 'react';

interface PageProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

export function Page({ title, subtitle, children }: PageProps) {
  return (
    <main className="mx-auto flex max-w-md flex-col gap-5 px-5 pt-[max(1.5rem,env(safe-area-inset-top))]">
      <header className="flex flex-col gap-1">
        <h1 className="text-[28px] leading-tight font-extrabold tracking-tight">{title}</h1>
        {subtitle && <p className="text-muted">{subtitle}</p>}
      </header>
      {children}
    </main>
  );
}
