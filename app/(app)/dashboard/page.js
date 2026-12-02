"use client";

import { useUser } from "@/components/auth/user-context";

export default function DashboardPage() {
  const { user } = useUser();

  return (
    <div className="flex flex-1 flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-muted-foreground">
          Ciao {user.name}, ecco come vanno i tuoi soldi.
        </p>
      </div>
    </div>
  );
}
