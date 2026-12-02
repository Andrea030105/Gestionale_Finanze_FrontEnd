import { CategoryDot } from "@/components/categories/category-dot";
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

export function TransactionsTable({ transactions, categories }) {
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
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions.length === 0 && (
          <TableRow>
            <TableCell
              colSpan={4}
              className="py-8 text-center text-muted-foreground"
            >
              Nessun movimento con questi filtri.
            </TableCell>
          </TableRow>
        )}
        {transactions.map((transaction) => {
          const category = categoryById.get(transaction.category_id);
          return (
            <TableRow key={transaction.id}>
              <TableCell className="tabular-nums text-muted-foreground">
                {formatDate(transaction.date)}
              </TableCell>
              <TableCell className="font-medium">{transaction.name}</TableCell>
              <TableCell>
                {category && (
                  <CategoryDot
                    name={category.name}
                    color={category.badge_color}
                  />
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
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
