import { cn } from "@/lib/utils";
import { COLOR_CLASSES } from "@/lib/categories";

export function CategoryDot({ name, color }) {
  return (
    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
      <span
        aria-hidden="true"
        className={cn("size-2 shrink-0 rounded-full", COLOR_CLASSES[color])}
      />
      {name}
    </span>
  );
}
