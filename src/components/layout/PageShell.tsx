import type { ReactNode } from "react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-black">
      <Header />
      <main className="relative z-10 flex min-h-[100svh] flex-1 flex-col bg-background">{children}</main>
      <Footer />
    </div>
  );
}
