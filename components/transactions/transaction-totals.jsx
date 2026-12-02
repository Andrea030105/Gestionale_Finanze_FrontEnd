import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatEuro } from "@/lib/format";

export function TransactionTotals({ totals }) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card>
        <CardHeader>
          <CardDescription>Entrate</CardDescription>
          <CardTitle className="text-2xl tabular-nums text-green-700 dark:text-green-400">
            {formatEuro(totals.inflows, { signed: true })}
          </CardTitle>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader>
          <CardDescription>Uscite</CardDescription>
          <CardTitle className="text-2xl tabular-nums">
            {formatEuro(totals.outflows)}
          </CardTitle>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader>
          <CardDescription>Netto</CardDescription>
          <CardTitle className="text-2xl tabular-nums">
            {formatEuro(totals.net, { signed: true })}
          </CardTitle>
        </CardHeader>
      </Card>
    </div>
  );
}
