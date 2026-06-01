"use client";

import type { ReactNode } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { MobileNav } from "@/components/layout/MobileNav";
import { Header } from "@/components/layout/Header";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { useMounted } from "@/hooks/useMounted";

interface Props {
  children: ReactNode;
}

/**
 * The persistent application frame: sidebar, header, mobile bar, and the main
 * content column. Content is gated on client mount so that pages relying on
 * persisted (localStorage) state never trigger a hydration mismatch.
 */
export function AppShell({ children }: Props) {
  const isMounted = useMounted();
  const content = isMounted ? children : <LoadingSpinner label="Preparing your kitchen" />;

  return (
    <div className="min-h-screen bg-bg-base">
      <Sidebar />
      <div className="flex min-h-screen flex-col lg:pl-64">
        <Header />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-28 pt-6 lg:px-8 lg:pb-12">
          {content}
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
