"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { UserProvider } from "@/components/auth/user-context";
import { AppSidebar } from "@/components/layout/app-sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { getMe, logout } from "@/lib/api";

export default function AppLayout({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function loadUser() {
      try {
        setUser(await getMe());
      } catch (err) {
        if (err.status === 401) {
          router.replace("/accedi");
        } else {
          toast.error(err.message);
        }
      }
    }

    loadUser();
  }, [router]);

  async function handleLogout() {
    try {
      await logout();
      setUser(null);
      router.replace("/accedi");
    } catch (err) {
      toast.error(err.message);
    }
  }

  function handleApiError(err) {
    if (err.status === 401) {
      setUser(null);
      router.replace("/accedi");
    }
    toast.error(err.message);
  }

  if (user === null) {
    return (
      <main className="flex flex-1 flex-col gap-4 p-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-64 w-full" />
      </main>
    );
  }

  return (
    <UserProvider
      user={user}
      logout={handleLogout}
      handleApiError={handleApiError}
    >
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset className="bg-zinc-300/30 dark:bg-background">
          <header className="flex h-14 items-center gap-2 border-b px-4 md:hidden">
            <SidebarTrigger />
            <span className="font-semibold">Tuttoconto</span>
          </header>
          {children}
        </SidebarInset>
      </SidebarProvider>
    </UserProvider>
  );
}
