"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { useUser } from "@/components/auth/user-context";
import { Plus } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { TransactionTotals } from "@/components/transactions/transaction-totals";
import { TransactionsTable } from "@/components/transactions/transactions-table";
import { TransactionsFilters } from "@/components/transactions/transactions-filters";
import { TransactionForm } from "@/components/transactions/transaction-form";
import { DeleteTransactionDialog } from "@/components/transactions/delete-transaction-dialog";
import { getCategories, getTransactions } from "@/lib/api";
import { getShortcutRange } from "@/lib/format";
import { Button } from "@/components/ui/button";

const PAGE_SIZE = 20;

const EMPTY_FILTERS = { date_from: "", date_to: "", type: "", category_id: [] };

export default function TransactionsPage() {
  const { handleApiError } = useUser();
  const [categories, setCategories] = useState([]);
  const [data, setData] = useState(null);
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [filterError, setFilterError] = useState(null);
  const [page, setPage] = useState(1);

  useLayoutEffect(() => {
    return () => {
      setFormOpen(false);
      setDeleting(null);
    };
  }, []);

  function handleFilterChange(changes) {
    setFilters({ ...filters, ...changes });
    setPage(1);
  }

  function handleShortcut(name) {
    setFilters({ ...filters, ...getShortcutRange(name) });
    setPage(1);
  }

  function handleReset() {
    setFilters(EMPTY_FILTERS);
    setPage(1);
  }

  function handleSaved() {
    setFormOpen(false);
    setReloadKey(reloadKey + 1);
  }

  function handleNew() {
    setEditing(null);
    setFormOpen(true);
  }

  function handleEdit(transaction) {
    setEditing(transaction);
    setFormOpen(true);
  }

  function handleDeleted() {
    setDeleting(null);
    if (data.items.length === 1 && page > 1) {
      setPage(page - 1);
    } else {
      setReloadKey(reloadKey + 1);
    }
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
          offset: (page - 1) * PAGE_SIZE,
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
  }, [filters, page, reloadKey]);

  const totalPages =
    data === null ? 1 : Math.max(1, Math.ceil(data.count / PAGE_SIZE));

  return (
    <div className="flex flex-1 flex-col gap-6 p-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Movimenti</h1>
          <p className="text-muted-foreground">
            Tutte le entrate e le uscite del tuo conto.
          </p>
        </div>
        <Button type="button" onClick={handleNew}>
          <Plus />
          Nuovo movimento
        </Button>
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
              onEdit={handleEdit}
              onDelete={setDeleting}
            />
            <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3 text-sm text-muted-foreground">
              <span>
                {data.count} movimenti · pagina {page} di {totalPages}
              </span>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}
                >
                  Precedente
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => setPage(page + 1)}
                >
                  Successiva
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
      <TransactionForm
        open={formOpen}
        onOpenChange={setFormOpen}
        transaction={editing}
        categories={categories}
        onSaved={handleSaved}
      />
      <DeleteTransactionDialog
        transaction={deleting}
        onClose={() => setDeleting(null)}
        onDeleted={handleDeleted}
      />
    </div>
  );
}
