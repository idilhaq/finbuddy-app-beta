"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { Navigation } from "@/components/navigation/Navigation";
import { Loader2 } from "lucide-react";

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  // Show navigation only for authenticated users
  if (user) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="container mx-auto px-4 py-6">
          {children}
        </main>
      </div>
    );
  }

  // For unauthenticated users, render children without navigation
  return <>{children}</>;
}