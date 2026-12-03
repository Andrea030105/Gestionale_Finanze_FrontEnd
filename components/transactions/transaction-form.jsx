"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useUser } from "@/components/auth/user-context";
import { CategoryDot } from "@/components/categories/category-dot";
import { DatePicker } from "@/components/forms/date-picker";
import { FieldError } from "@/components/forms/field-error";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { createTransaction, updateTransaction } from "@/lib/api";
import { toApiAmount, toApiDate, toInputAmount } from "@/lib/format";

function initialForm(transaction) {
  if (transaction === null) {
    return {
      type: "outflows",
      amount: "",
      date: toApiDate(new Date()),
      category_id: "",
      name: "",
      description: "",
    };
  }
  return {
    type: transaction.type,
    amount: toInputAmount(transaction.amount),
    date: transaction.date,
    category_id: String(transaction.category_id),
    name: transaction.name,
    description: transaction.description ?? "",
  };
}

export function TransactionForm({
  open,
  onOpenChange,
  transaction,
  categories,
  onSaved,
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="top-[8vh] max-h-[84vh] translate-y-0 overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {transaction === null ? "Nuovo movimento" : "Modifica movimento"}
          </DialogTitle>
          <DialogDescription>
            {transaction === null
              ? "Registra un'entrata o un'uscita sul tuo conto."
              : "Correggi i dati del movimento e salva."}
          </DialogDescription>
        </DialogHeader>
        <TransactionFields
          transaction={transaction}
          categories={categories}
          onSaved={onSaved}
        />
      </DialogContent>
    </Dialog>
  );
}

function TransactionFields({ transaction, categories, onSaved }) {
  const { handleApiError } = useUser();
  const [form, setForm] = useState(() => initialForm(transaction));
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const activeCategories = categories.filter(
    (category) =>
      category.archived_at === null || category.id === transaction?.category_id,
  );

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    const data = {
      type: form.type,
      amount: toApiAmount(form.amount, form.type),
      date: form.date,
      category_id: form.category_id === "" ? null : Number(form.category_id),
      name: form.name,
      description: form.description.trim() === "" ? null : form.description,
    };
    try {
      if (transaction === null) {
        await createTransaction(data);
      } else {
        await updateTransaction(transaction.id, data);
      }
      toast.success("Movimento salvato");
      onSaved();
    } catch (err) {
      if (err.field) {
        setError(err);
      } else {
        handleApiError(err);
      }
      setLoading(false);
    }
  }

  return (
    <form
      method="POST"
      noValidate
      onSubmit={handleSubmit}
      className="grid gap-4"
    >
      <div className="grid gap-2">
        <Label id="type-label">Tipo</Label>
        <ToggleGroup
          type="single"
          variant="outline"
          value={form.type}
          onValueChange={(value) => {
            if (value) {
              setForm({ ...form, type: value });
            }
          }}
          aria-labelledby="type-label"
          className="w-full"
        >
          <ToggleGroupItem value="outflows" className="flex-1">
            Uscita
          </ToggleGroupItem>
          <ToggleGroupItem value="inflows" className="flex-1">
            Entrata
          </ToggleGroupItem>
        </ToggleGroup>
        <FieldError error={error} field="type" />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="amount">Importo</Label>
        <div className="relative">
          <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground">
            €
          </span>
          <Input
            id="amount"
            name="amount"
            inputMode="decimal"
            autoComplete="off"
            placeholder="0,00"
            value={form.amount}
            onChange={update}
            aria-invalid={error?.field === "amount"}
            className="pl-7"
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Scrivi l'importo senza segno: per le uscite il meno lo aggiunge l'app.
        </p>
        <FieldError error={error} field="amount" />
      </div>

      <div className="grid items-start gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="date">Data</Label>
          <DatePicker
            id="date"
            value={form.date}
            onChange={(value) => setForm({ ...form, date: value })}
            max={toApiDate(new Date())}
            required
            invalid={error?.field === "date"}
          />
          <FieldError error={error} field="date" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="category_id">Categoria</Label>
          <Select
            value={form.category_id}
            onValueChange={(value) => setForm({ ...form, category_id: value })}
          >
            <SelectTrigger
              id="category_id"
              className="w-full"
              aria-invalid={error?.field === "category_id"}
            >
              <SelectValue placeholder="Scegli una categoria" />
            </SelectTrigger>
            <SelectContent>
              {activeCategories.map((category) => (
                <SelectItem key={category.id} value={String(category.id)}>
                  <CategoryDot
                    name={category.name}
                    color={category.badge_color}
                  />
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError error={error} field="category_id" />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="name">Nome</Label>
        <Input
          id="name"
          name="name"
          autoComplete="off"
          placeholder="Per esempio: Supermercato"
          value={form.name}
          onChange={update}
          aria-invalid={error?.field === "name"}
        />
        <FieldError error={error} field="name" />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="description">
          Descrizione
          <span className="font-normal text-muted-foreground">
            (facoltativa)
          </span>
        </Label>
        <Textarea
          id="description"
          name="description"
          rows={3}
          placeholder="Per esempio: spesa della settimana"
          value={form.description}
          onChange={update}
        />
      </div>

      <DialogFooter>
        <DialogClose asChild>
          <Button type="button" variant="outline">
            Annulla
          </Button>
        </DialogClose>
        <Button type="submit" disabled={loading}>
          {loading ? "Salvataggio in corso..." : "Salva movimento"}
        </Button>
      </DialogFooter>
    </form>
  );
}
