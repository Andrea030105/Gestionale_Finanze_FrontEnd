"use client";

import { useEffect, useState } from "react";
import { useUser } from "@/components/auth/user-context";
import { Skeleton } from "@/components/ui/skeleton";
import { TransactionTotals } from "@/components/transactions/transaction-totals";
import { TransactionsTable } from "@/components/transactions/transactions-table";
import { getCategories, getTransactions } from "@/lib/api";

const PAGE_SIZE = 20;

export default function TransactionsPage() {
  const { handleApiError } = useUser();
  const [categories, setCategories] = useState([]);
  const [data, setData] = useState(null);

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
        const result = await getTransactions({ limit: PAGE_SIZE });
        if (!ignore) {
          setData(result);
        }
      } catch (err) {
        if (!ignore) {
          handleApiError(err);
        }
      }
    }

    loadTransactions();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div className="flex flex-1 flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold">Movimenti</h1>
        <p className="text-muted-foreground">
          Tutte le entrate e le uscite del tuo conto.
        </p>
      </div>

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
