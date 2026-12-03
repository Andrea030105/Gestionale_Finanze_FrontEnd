import Link from "next/link";
import {
  ArrowLeftRight,
  ChartLine,
  Landmark,
  LayoutDashboard,
  ListFilter,
  PiggyBank,
  Puzzle,
  Repeat,
  Search,
  SunMoon,
  Tag,
  Tags,
  TrendingUp,
} from "lucide-react";
import { MonthlyChart } from "@/components/dashboard/monthly-chart";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { SiteHeader } from "@/components/layout/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

const EXAMPLE_TOTALS = {
  inflows: "9000.00",
  outflows: "-4869.89",
  net: "4130.11",
};

const EXAMPLE_MONTHLY = [
  { month: "2026-07", inflows: "1800.00", outflows: "920.70" },
  { month: "2026-08", inflows: "1800.00", outflows: "1161.00" },
  { month: "2026-09", inflows: "1800.00", outflows: "876.55" },
  { month: "2026-10", inflows: "1800.00", outflows: "812.50" },
  { month: "2026-11", inflows: "1800.00", outflows: "1057.84" },
  { month: "2026-12", inflows: "0.00", outflows: "41.30" },
];

const FEATURES = [
  {
    icon: LayoutDashboard,
    title: "Dashboard",
    description:
      "Saldo attuale, entrate e uscite del periodo e un grafico mese per mese. Scegli tra Mese, 3 mesi, 6 mesi e Anno.",
  },
  {
    icon: ArrowLeftRight,
    title: "Movimenti",
    description:
      "Aggiungi, modifica ed elimina entrate e uscite. L'importo si scrive come in Italia: 1.234,50.",
  },
  {
    icon: ListFilter,
    title: "Filtri e totali",
    description:
      "Filtra per periodo, tipo e categoria: entrate, uscite e netto seguono sempre i filtri scelti.",
  },
  {
    icon: Search,
    title: "Ricerca per nome",
    description:
      "Bastano due lettere per trovare un movimento, in tutte le pagine dell'elenco.",
  },
  {
    icon: Tags,
    title: "Categorie pronte",
    description:
      "Spesa, Casa, Stipendio e le altre categorie sono già pronte, ognuna con il suo colore.",
  },
  {
    icon: SunMoon,
    title: "Chiaro, scuro e telefono",
    description:
      "Tema chiaro e scuro e una sidebar che si apre con un tocco quando lo schermo è piccolo.",
  },
];

const UPCOMING = [
  {
    icon: TrendingUp,
    title: "Previsioni",
    description:
      "Una stima di come chiuderai il mese, a partire dai movimenti che hai già.",
  },
  {
    icon: PiggyBank,
    title: "Obiettivi di risparmio",
    description:
      "Una cifra da mettere da parte e una barra che mostra quanto manca.",
  },
  {
    icon: Repeat,
    title: "Movimenti ricorrenti",
    description:
      "Affitto, stipendio e abbonamenti inseriti una volta sola, ogni mese.",
  },
  {
    icon: Landmark,
    title: "Più conti",
    description: "Conto corrente, carta e contanti, ognuno con il suo saldo.",
  },
  {
    icon: ChartLine,
    title: "Andamento del saldo",
    description: "Il saldo giorno per giorno, non solo il totale di oggi.",
  },
  {
    icon: Tag,
    title: "Categorie personalizzate",
    description: "Crea, rinomina e archivia le tue categorie.",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader className="sticky top-0 z-50 bg-background/90 backdrop-blur" />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-20 px-4 py-16 sm:px-8">
        <section className="flex flex-col items-center gap-5 text-center">
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Tutte le tue finanze in un posto solo
          </h1>
          <p className="max-w-2xl text-lg text-pretty text-muted-foreground">
            Tuttoconto è per chiunque voglia gestire al meglio i propri soldi
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button size="lg" asChild>
              <Link href="/registrazione">Crea un account</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/accedi">Accedi</Link>
            </Button>
          </div>
        </section>

        <section aria-labelledby="problem-title">
          <Card>
            <CardContent className="grid gap-6 md:grid-cols-3 md:items-center">
              <div className="flex flex-col gap-2 md:border-r md:pr-6">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                    <Puzzle className="size-4.5" />
                  </span>
                  <h2
                    id="problem-title"
                    className="text-2xl font-semibold tracking-tight"
                  >
                    Il problema
                  </h2>
                </div>
                <p className="text-sm text-muted-foreground">
                  Perché nasce Tuttoconto
                </p>
              </div>
              <div className="flex flex-col gap-3 text-muted-foreground md:col-span-2">
                <p>
                  I movimenti stanno nell&apos;app della banca, gli obiettivi di
                  risparmio in un foglio di calcolo, le spese che tornano ogni
                  mese solo nella testa. Per capire come vanno i soldi bisogna
                  aprire tre posti diversi.
                </p>
                <p>
                  Tuttoconto vuole mettere tutto in un&apos;app sola: movimenti,
                  andamento, previsioni, obiettivi di risparmio, spese
                  ricorrenti e più conti. Si parte dalle basi: entrate, uscite e
                  saldo.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        <section
          aria-labelledby="preview-title"
          className="flex flex-col gap-6"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex flex-col gap-2">
              <h2
                id="preview-title"
                className="text-2xl font-semibold tracking-tight"
              >
                Come si vede
              </h2>
              <p className="text-muted-foreground">
                La dashboard con sei mesi di movimenti.
              </p>
            </div>
            <Badge variant="outline">Dati di esempio</Badge>
          </div>
          <div className="flex flex-col gap-4 rounded-xl border bg-muted/40 p-4 sm:p-6">
            <SummaryCards
              balanceNow="5630.11"
              openingBalance="1500.00"
              openingDate="2026-07-01"
              totals={EXAMPLE_TOTALS}
              periodLabel="luglio – dicembre 2026"
            />
            <MonthlyChart monthly={EXAMPLE_MONTHLY} />
          </div>
        </section>

        <section
          aria-labelledby="features-title"
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <h2
              id="features-title"
              className="text-2xl font-semibold tracking-tight"
            >
              Cosa fa oggi
            </h2>
            <p className="text-muted-foreground">
              Tutto quello che trovi già nell&apos;app.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <Card key={title}>
                <CardHeader className="gap-2">
                  <span className="mb-2 flex size-9 items-center justify-center rounded-lg bg-muted">
                    <Icon className="size-4.5" />
                  </span>
                  <CardTitle>{title}</CardTitle>
                  <CardDescription>{description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="upcoming-title"
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <h2
              id="upcoming-title"
              className="text-2xl font-semibold tracking-tight"
            >
              Cosa arriverà
            </h2>
            <p className="text-muted-foreground">
              Le prossime funzionalità, per avere davvero tutto in un posto
              solo.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {UPCOMING.map(({ icon: Icon, title, description }) => (
              <Card key={title} className="bg-muted/40 shadow-none">
                <CardHeader className="gap-2">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-background">
                      <Icon className="size-4.5" />
                    </span>
                    <Badge variant="secondary">Prossimamente</Badge>
                  </div>
                  <CardTitle>{title}</CardTitle>
                  <CardDescription>{description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <footer className="border-t px-4 py-5 text-sm text-muted-foreground sm:px-8">
        Tuttoconto · 2026
      </footer>
    </>
  );
}
