import { ChevronDown, Search } from "lucide-react";
import { CategoryDot } from "@/components/categories/category-dot";
import { FieldError } from "@/components/forms/field-error";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const SHORTCUTS = [
  { value: "today", label: "Oggi" },
  { value: "week", label: "Settimana" },
  { value: "month", label: "Mese" },
  { value: "year", label: "Anno" },
];

const TYPES = [
  { value: "all", label: "Tutti" },
  { value: "inflows", label: "Entrate" },
  { value: "outflows", label: "Uscite" },
];

export function TransactionsFilters({
  filters,
  categories,
  search,
  error,
  onChange,
  onSearchChange,
  onShortcut,
  onReset,
}) {
  const selected = categories.filter((category) =>
    filters.category_id.includes(category.id),
  );

  let categoryLabel = "Tutte le categorie";
  if (selected.length === 1) {
    categoryLabel = selected[0].name;
  } else if (selected.length > 1) {
    categoryLabel = `${selected.length} categorie`;
  }

  function toggleCategory(id, checked) {
    const ids = checked
      ? [...filters.category_id, id]
      : filters.category_id.filter((item) => item !== id);
    onChange({ category_id: ids });
  }

  return (
    <Card>
      <CardContent className="flex flex-col gap-4">
        <div className="grid gap-2 sm:max-w-sm">
          <Label htmlFor="search">Cerca per nome</Label>
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="search"
              type="search"
              placeholder="Es. supermercato"
              autoComplete="off"
              className="pl-8"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
            />
          </div>
          <p className="text-xs text-muted-foreground">
            Scrivi almeno 2 lettere.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">Periodo veloce</span>
          {SHORTCUTS.map(({ value, label }) => (
            <Button
              key={value}
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onShortcut(value)}
            >
              {label}
            </Button>
          ))}
        </div>

        <div className="flex flex-wrap items-start gap-4">
          <div className="grid gap-2">
            <Label htmlFor="date_from">Dal</Label>
            <Input
              id="date_from"
              type="date"
              value={filters.date_from}
              onChange={(event) => onChange({ date_from: event.target.value })}
              aria-invalid={error?.field === "date_from"}
            />
            <FieldError error={error} field="date_from" />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="date_to">Al</Label>
            <Input
              id="date_to"
              type="date"
              value={filters.date_to}
              onChange={(event) => onChange({ date_to: event.target.value })}
              aria-invalid={error?.field === "date_to"}
            />
            <FieldError error={error} field="date_to" />
          </div>

          <div className="grid gap-2">
            <span className="text-sm font-medium">Tipo</span>
            <ToggleGroup
              type="single"
              variant="outline"
              value={filters.type || "all"}
              onValueChange={(value) => {
                if (value) {
                  onChange({ type: value === "all" ? "" : value });
                }
              }}
              aria-label="Tipo"
            >
              {TYPES.map(({ value, label }) => (
                <ToggleGroupItem key={value} value={value}>
                  {label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          <div className="grid gap-2">
            <span className="text-sm font-medium">Categorie</span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  className="min-w-48 justify-between"
                >
                  {categoryLabel}
                  <ChevronDown />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                {categories.map((category) => (
                  <DropdownMenuCheckboxItem
                    key={category.id}
                    checked={filters.category_id.includes(category.id)}
                    onCheckedChange={(checked) =>
                      toggleCategory(category.id, checked)
                    }
                    onSelect={(event) => event.preventDefault()}
                  >
                    <CategoryDot
                      name={
                        category.archived_at
                          ? `${category.name} (archiviata)`
                          : category.name
                      }
                      color={category.badge_color}
                    />
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <Button
            type="button"
            variant="ghost"
            className="self-end"
            onClick={onReset}
          >
            Azzera filtri
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
