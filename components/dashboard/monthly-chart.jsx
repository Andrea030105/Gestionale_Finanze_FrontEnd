"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const MONTH_LABELS = [
  "Gen",
  "Feb",
  "Mar",
  "Apr",
  "Mag",
  "Giu",
  "Lug",
  "Ago",
  "Set",
  "Ott",
  "Nov",
  "Dic",
];

const chartConfig = {
  inflows: {
    label: "Entrate",
    theme: {
      light: "var(--color-green-600)",
      dark: "var(--color-green-500)",
    },
  },
  outflows: {
    label: "Uscite",
    theme: {
      light: "var(--color-zinc-900)",
      dark: "var(--color-zinc-100)",
    },
  },
};

export function MonthlyChart({ monthly }) {
  const chartData = monthly.map((item) => ({
    label: MONTH_LABELS[Number(item.month.split("-")[1]) - 1],
    inflows: Number(item.inflows),
    outflows: Number(item.outflows),
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Entrate e uscite per mese</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-64 w-full"
        >
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis tickLine={false} axisLine={false} width={48} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="inflows" fill="var(--color-inflows)" radius={4} />
            <Bar dataKey="outflows" fill="var(--color-outflows)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
