import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDate, formatEuro } from "@/lib/format";

export function SummaryCards({
  balanceNow,
  openingBalance,
  openingDate,
  totals,
  periodLabel,
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card>
        <CardHeader>
          <CardDescription>Saldo attuale</CardDescription>
          <CardTitle className="text-3xl tabular-nums">
            {formatEuro(balanceNow)}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-xs text-muted-foreground">
          Saldo iniziale {formatEuro(openingBalance)} al{" "}
          {formatDate(openingDate)}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardDescription>Entrate del periodo</CardDescription>
          <CardTitle className="text-3xl tabular-nums text-green-700 dark:text-green-400">
            {formatEuro(totals.inflows, { signed: true })}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-xs text-muted-foreground">
          {periodLabel}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardDescription>Uscite del periodo</CardDescription>
          <CardTitle className="text-3xl tabular-nums">
            {formatEuro(totals.outflows)}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-xs text-muted-foreground">
          Netto del periodo {formatEuro(totals.net, { signed: true })}
        </CardContent>
      </Card>
    </div>
  );
}
