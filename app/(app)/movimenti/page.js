"use client";

import { useEffect, useState } from "react";
import { useUser } from "@/components/auth/user-context";
import { Skeleton } from "@/components/ui/skeleton";
import { TransactionTotals } from "@/components/transactions/transaction-totals";
import { TransactionsTable } from "@/components/transactions/transactions-table";
import { TransactionsFilters } from "@/components/transactions/transactions-filters";
import { getCategories, getTransactions } from "@/lib/api";
import { getShortcutRange } from "@/lib/format";

const PAGE_SIZE = 20;

const EMPTY_FILTERS = { date_from: "", date_to: "", type: "", category_id: [] };

export default function TransactionsPage() {
  const { handleApiError } = useUser();
  const [categories, setCategories] = useState([]);
  const [data, setData] = useState(null);
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [filterError, setFilterError] = useState(null);

  function handleFilterChange(changes) {
    setFilters({ ...filters, ...changes });
  }

  function handleShortcut(name) {
    setFilters({ ...filters, ...getShortcutRange(name) });
  }

  function handleReset() {
    setFilters(EMPTY_FILTERS);
  }

  useEffect(() => {
    let ignore = false;

    async function loadCategories() {
      try {
        const result = await getCategories({ includeArchived: true });
        if (!ignore) {
          setCategories(result);
        }
      } catch (err) {
        if (!ignore) {
          handleApiError(err);
        }
      }
    }

    loadCategories();

    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    let ignore = false;

    async function loadTransactions() {
      try {
        const result = await getTransactions({
          ...filters,
          limit: PAGE_SIZE,
        });
        if (!ignore) {
          setData(result);
          setFilterError(null);
        }
      } catch (err) {
        if (!ignore) {
          if (err.field) {
            setFilterError(err);
          } else {
            handleApiError(err);
          }
        }
      }
    }

    loadTransactions();

    return () => {
      ignore = true;
    };
  }, [filters]);

  return (
    <div className="flex flex-1 flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold">Movimenti</h1>
        <p className="text-muted-foreground">
          Tutte le entrate e le uscite del tuo conto.
        </p>
      </div>
      <TransactionsFilters
        filters={filters}
        categories={categories}
        error={filterError}
        onChange={handleFilterChange}
        onShortcut={handleShortcut}
        onReset={handleReset}
      />
      {data === null ? (
        <Skeleton className="h-64 w-full" />
      ) : (
        <>
          <TransactionTotals totals={data.totals} />
          <div className="rounded-xl border bg-card">
            <TransactionsTable
              transactions={data.items}
              categories={categories}
            />
            <p className="border-t px-4 py-3 text-sm text-muted-foreground">
              {data.count} movimenti
            </p>
          </div>
        </>
      )}
    </div>
  );
}
