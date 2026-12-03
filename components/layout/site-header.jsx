import Link from "next/link";
import { Wallet } from "lucide-react";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SiteHeader({ className }) {
  return (
    <header
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 border-b bg-background px-4 py-4 sm:px-8",
        className,
      )}
    >
      <Link href="/" className="flex items-center gap-2.5 font-semibold">
        <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Wallet className="size-4.5" />
        </span>
        Tuttoconto
      </Link>
      <nav aria-label="Menu" className="flex items-center gap-2">
        <Button variant="ghost" asChild>
          <Link href="/accedi">Accedi</Link>
        </Button>
        <Button asChild>
          <Link href="/registrazione">Registrati</Link>
        </Button>
        <ThemeToggle />
      </nav>
    </header>
  );
}
