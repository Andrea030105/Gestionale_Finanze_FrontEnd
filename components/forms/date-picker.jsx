"use client";

import { useState } from "react";
import { CalendarIcon } from "lucide-react";
import { it } from "react-day-picker/locale";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { formatDate, toApiDate } from "@/lib/format";

function fromApiDate(value) {
  if (!value) {
    return undefined;
  }
  const [year, month, day] = value.split("-");
  return new Date(Number(year), Number(month) - 1, Number(day));
}

function parseTypedDate(text) {
  const match = text.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!match) {
    return null;
  }
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

export function DatePicker({
  id,
  value,
  onChange,
  max,
  required = false,
  invalid = false,
  dialog = false,
  placeholder = "gg/mm/aaaa",
}) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(value ? formatDate(value) : "");
  const [lastValue, setLastValue] = useState(value);
  const selected = fromApiDate(value);
  const maxDate = fromApiDate(max);

  if (value !== lastValue) {
    setLastValue(value);
    setText(value ? formatDate(value) : "");
  }

  function send(newValue) {
    setLastValue(newValue);
    onChange(newValue);
  }

  function handleTextChange(event) {
    const newText = event.target.value;
    setText(newText);
    if (newText.trim() === "") {
      send("");
      return;
    }
    const date = parseTypedDate(newText);
    if (date) {
      send(toApiDate(date));
    }
  }

  function handleBlur() {
    setText(value ? formatDate(value) : "");
  }

  function handleSelect(date) {
    const newValue = date ? toApiDate(date) : "";
    setText(newValue ? formatDate(newValue) : "");
    send(newValue);
    setOpen(false);
  }

  const input = (
    <Input
      id={id}
      value={text}
      placeholder={placeholder}
      autoComplete="off"
      maxLength={10}
      aria-invalid={invalid}
      onChange={handleTextChange}
      onBlur={handleBlur}
      className="pr-10"
    />
  );

  const calendarButton = (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      aria-label="Apri il calendario"
      className="absolute top-1/2 right-1 -translate-y-1/2"
    >
      <CalendarIcon />
    </Button>
  );

  const calendar = (
    <Calendar
      mode="single"
      locale={it}
      fixedWeeks
      required={required}
      selected={selected}
      defaultMonth={selected ?? maxDate}
      onSelect={handleSelect}
      disabled={maxDate ? { after: maxDate } : undefined}
      className={dialog ? "bg-transparent p-0" : undefined}
    />
  );

  if (dialog) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <div className="relative">
          {input}
          <DialogTrigger asChild>{calendarButton}</DialogTrigger>
        </div>
        <DialogContent
          className="w-auto gap-4 p-4 sm:max-w-fit"
          aria-describedby={undefined}
        >
          <DialogHeader>
            <DialogTitle>Scegli una data</DialogTitle>
          </DialogHeader>
          {calendar}
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverAnchor asChild>
        <div className="relative">
          {input}
          <PopoverTrigger asChild>{calendarButton}</PopoverTrigger>
        </div>
      </PopoverAnchor>
      <PopoverContent
        className="w-auto p-0"
        align="start"
        side="bottom"
        avoidCollisions={false}
      >
        {calendar}
      </PopoverContent>
    </Popover>
  );
}
