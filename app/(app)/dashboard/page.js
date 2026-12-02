"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useUser } from "@/components/auth/user-context";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { getCategories, getDashboard, getTransactions } from "@/lib/api";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { getPeriodRange } from "@/lib/format";
import { MonthlyChart } from "@/components/dashboard/monthly-chart";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";

const PERIODS = [
  { value: "1m", label: "Mese" },
  { value: "3m", label: "3 mesi" },
  { value: "6m", label: "6 mesi" },
  { value: "1y", label: "Anno" },
];

export default function DashboardPage() {
  const { user, handleApiError } = useUser();
  const [period, setPeriod] = useState("6m");
  const [data, setData] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function loadDashboard() {
      const range = getPeriodRange(period);
      try {
        const [dashboard, transactions, categories] = await Promise.all([
          getDashboard(range),
          getTransactions({ ...range, limit: 5 }),
          getCategories({ includeArchived: true }),
        ]);
        if (!ignore) {
          setData({ dashboard, transactions, categories });
        }
      } catch (err) {
        if (!ignore) {
          handleApiError(err);
        }
      }
    }

    loadDashboard();

    return () => {
      ignore = true;
    };
  }, [period]);

  return (
    <div className="flex flex-1 flex-col gap-6 p-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="text-muted-foreground">
            Ciao {user.name}, ecco come vanno i tuoi soldi.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <ToggleGroup
            type="single"
            variant="outline"
            value={period}
            onValueChange={(value) => {
              if (value) {
                setPeriod(value);
              }
            }}
            aria-label="Periodo"
          >
            {PERIODS.map(({ value, label }) => (
              <ToggleGroupItem key={value} value={value}>
                {label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Button asChild>
            <Link href="/movimenti">
              <Plus />
              Nuovo movimento
            </Link>
          </Button>
        </div>
      </div>

      {data === null ? (
        <Skeleton className="h-32 w-full" />
      ) : (
        <>
          <SummaryCards
            balanceNow={data.dashboard.balance_now}
            totals={data.transactions.totals}
          />
          <MonthlyChart monthly={data.dashboard.monthly} />
          <RecentTransactions
            transactions={data.transactions.items}
            categories={data.categories}
          />
        </>
      )}
    </div>
  );
}
