import Link from "next/link";
import { CategoryDot } from "@/components/categories/category-dot";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate, formatEuro } from "@/lib/format";
import { cn } from "@/lib/utils";

export function RecentTransactions({ transactions, categories }) {
  const categoryById = new Map(
    categories.map((category) => [category.id, category]),
  );

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Ultimi movimenti</CardTitle>
        <Link
          href="/movimenti"
          className="text-sm text-muted-foreground hover:underline"
        >
          Vedi tutti
        </Link>
      </CardHeader>
      <CardContent>
        <ul className="divide-y">
          {transactions.map((transaction) => {
            const category = categoryById.get(transaction.category_id);
            return (
              <li key={transaction.id} className="flex items-center gap-3 py-3">
                <span className="w-24 shrink-0 text-sm tabular-nums text-muted-foreground">
                  {formatDate(transaction.date)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{transaction.name}</p>
                  {category && (
                    <CategoryDot
                      name={category.name}
                      color={category.badge_color}
                    />
                  )}
                </div>
                <span
                  className={cn(
                    "font-semibold tabular-nums",
                    transaction.type === "inflows" &&
                      "text-green-700 dark:text-green-400",
                  )}
                >
                  {formatEuro(transaction.amount, { signed: true })}
                </span>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
