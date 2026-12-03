"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useUser } from "@/components/auth/user-context";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { deleteTransaction } from "@/lib/api";

export function DeleteTransactionDialog({ transaction, onClose, onDeleted }) {
  const { handleApiError } = useUser();
  const [loading, setLoading] = useState(false);

  async function handleDelete(event) {
    event.preventDefault();
    setLoading(true);
    try {
      await deleteTransaction(transaction.id);
      toast.success("Movimento eliminato");
      onDeleted();
    } catch (err) {
      handleApiError(err);
    }
    setLoading(false);
  }

  return (
    <AlertDialog
      open={transaction !== null}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Eliminare «{transaction?.name}»?</AlertDialogTitle>
          <AlertDialogDescription>
            Il movimento verrà cancellato e i totali aggiornati. Non si può
            annullare.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={loading}>Annulla</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            disabled={loading}
            onClick={handleDelete}
          >
            {loading ? "Eliminazione in corso..." : "Elimina"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
