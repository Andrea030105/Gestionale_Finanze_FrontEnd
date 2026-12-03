"use client";

import { useState } from "react";
import { CalendarIcon } from "lucide-react";
import { it } from "react-day-picker/locale";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { formatDate, toApiDate } from "@/lib/format";
import { cn } from "@/lib/utils";

function fromApiDate(value) {
  if (!value) {
    return undefined;
  }
  const [year, month, day] = value.split("-");
  return new Date(Number(year), Number(month) - 1, Number(day));
}

export function DatePicker({
  id,
  value,
  onChange,
  max,
  required = false,
  invalid = false,
  placeholder = "Scegli una data",
}) {
  const [open, setOpen] = useState(false);
  const selected = fromApiDate(value);
  const maxDate = fromApiDate(max);

  function handleSelect(date) {
    onChange(date ? toApiDate(date) : "");
    setOpen(false);
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          aria-invalid={invalid}
          className={cn(
            "w-full justify-start font-normal",
            !value && "text-muted-foreground",
          )}
        >
          <CalendarIcon />
          {value ? formatDate(value) : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          locale={it}
          required={required}
          selected={selected}
          defaultMonth={selected ?? maxDate}
          onSelect={handleSelect}
          disabled={maxDate ? { after: maxDate } : undefined}
        />
      </PopoverContent>
    </Popover>
  );
}
