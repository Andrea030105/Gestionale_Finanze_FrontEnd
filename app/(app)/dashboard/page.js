"use client";

import { useUser } from "@/components/auth/user-context";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const { user, logout } = useUser();

  return (
    <main className="flex flex-1 flex-col items-start gap-4 p-6">
      <h1 className="text-2xl font-semibold">Ciao, {user.name}</h1>
      <p className="text-muted-foreground">{user.email}</p>
      <Button variant="outline" onClick={logout}>
        Esci
      </Button>
    </main>
  );
}
