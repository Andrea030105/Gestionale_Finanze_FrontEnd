import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme/theme-toggle";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-semibold">Gestione Finanze</h1>
      <div className="flex gap-2">
        <Button>Funziona</Button>
        <ThemeToggle />
      </div>
    </main>
  );
}
