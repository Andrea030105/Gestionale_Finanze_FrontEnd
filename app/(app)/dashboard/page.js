"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { Plus } from "lucide-react";
import { useUser } from "@/components/auth/user-context";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { EmptyState } from "@/components/dashboard/empty-state";
import { MonthlyChart } from "@/components/dashboard/monthly-chart";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { TransactionForm } from "@/components/transactions/transaction-form";
import {
  getAccount,
  getCategories,
  getDashboard,
  getTransactions,
} from "@/lib/api";
import { formatPeriod, getPeriodRange } from "@/lib/format";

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
  const [formOpen, setFormOpen] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useLayoutEffect(() => {
    return () => {
      setFormOpen(false);
    };
  }, []);

  function handleSaved() {
    setFormOpen(false);
    setReloadKey(reloadKey + 1);
  }

  useEffect(() => {
    let ignore = false;

    async function loadDashboard() {
      const range = getPeriodRange(period);
      try {
        const [dashboard, transactions, categories, account] =
          await Promise.all([
            getDashboard(range),
            getTransactions({ ...range, limit: 5 }),
            getCategories({ includeArchived: true }),
            getAccount(),
          ]);
        if (!ignore) {
          setData({ dashboard, transactions, categories, account, range });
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
  }, [period, reloadKey]);

  const newTransactionButton = (
    <Button type="button" onClick={() => setFormOpen(true)}>
      <Plus />
      Nuovo movimento
    </Button>
  );

  function renderContent() {
    if (data === null) {
      return (
        <>
          <div className="grid gap-4 lg:grid-cols-3">
            <Skeleton className="h-36" />
            <Skeleton className="h-36" />
            <Skeleton className="h-36" />
          </div>
          <Skeleton className="h-80 w-full" />
        </>
      );
    }

    if (!data.dashboard.has_data) {
      return (
        <EmptyState
          title="Inserisci il tuo primo movimento"
          description="Quando avrai registrato qualche entrata o uscita, qui vedrai il saldo e il grafico mese per mese."
          action={newTransactionButton}
        />
      );
    }

    const summary = (
      <SummaryCards
        balanceNow={data.dashboard.balance_now}
        openingBalance={data.account.opening_balance}
        openingDate={data.account.opening_date}
        totals={data.transactions.totals}
        periodLabel={formatPeriod(data.range.date_from, data.range.date_to)}
      />
    );

    if (data.dashboard.monthly.length === 0) {
      return (
        <>
          {summary}
          <EmptyState
            title="Nessun movimento nel periodo"
            description="Scegli un periodo più lungo per vedere i tuoi movimenti."
          />
        </>
      );
    }

    return (
      <>
        {summary}
        <MonthlyChart monthly={data.dashboard.monthly} />
        <RecentTransactions
          transactions={data.transactions.items}
          categories={data.categories}
        />
      </>
    );
  }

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
          {newTransactionButton}
        </div>
      </div>

      {renderContent()}

      <TransactionForm
        open={formOpen}
        onOpenChange={setFormOpen}
        transaction={null}
        categories={data?.categories ?? []}
        onSaved={handleSaved}
      />
    </div>
  );
}
