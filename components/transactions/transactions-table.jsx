import { Pencil, Trash2 } from "lucide-react";
import { CategoryDot } from "@/components/categories/category-dot";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate, formatEuro } from "@/lib/format";
import { cn } from "@/lib/utils";

export function TransactionsTable({
  transactions,
  categories,
  onEdit,
  onDelete,
}) {
  const categoryById = new Map(
    categories.map((category) => [category.id, category]),
  );

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Data</TableHead>
          <TableHead>Nome</TableHead>
          <TableHead>Categoria</TableHead>
          <TableHead className="text-right">Importo</TableHead>
          <TableHead className="w-24">
            <span className="sr-only">Azioni</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions.length === 0 && (
          <TableRow>
            <TableCell
              colSpan={5}
              className="py-8 text-center text-muted-foreground"
            >
              Nessun movimento con questi filtri.
            </TableCell>
          </TableRow>
        )}
        {transactions.map((transaction) => {
          const category = categoryById.get(transaction.category_id);
          return (
            <TableRow
              key={transaction.id}
              onClick={() => onEdit(transaction)}
              className="cursor-pointer"
            >
              <TableCell className="tabular-nums text-muted-foreground">
                {formatDate(transaction.date)}
              </TableCell>
              <TableCell>
                <div className="font-medium">{transaction.name}</div>
                {transaction.description && (
                  <div
                    className="max-w-xs truncate text-xs text-muted-foreground"
                    title={transaction.description}
                  >
                    {transaction.description}
                  </div>
                )}
              </TableCell>
              <TableCell>
                {category && (
                  <Badge variant="outline" className="font-normal">
                    <CategoryDot
                      name={category.name}
                      color={category.badge_color}
                    />
                  </Badge>
                )}
              </TableCell>
              <TableCell
                className={cn(
                  "text-right font-semibold tabular-nums",
                  transaction.type === "inflows" &&
                    "text-green-700 dark:text-green-400",
                )}
              >
                {formatEuro(transaction.amount, { signed: true })}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`Modifica ${transaction.name}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      onEdit(transaction);
                    }}
                  >
                    <Pencil />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`Elimina ${transaction.name}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      onDelete(transaction);
                    }}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
