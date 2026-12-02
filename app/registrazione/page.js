"use client";

import { useState, useLayoutEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FieldError } from "@/components/forms/field-error";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { register } from "@/lib/api";

const EMPTY_FORM = {
  name: "",
  surname: "",
  email: "",
  password: "",
  date_of_birth: "",
  privacy_accepted: false,
};

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useLayoutEffect(() => {
    return () => {
      setForm(EMPTY_FORM);
      setError(null);
      setLoading(false);
    };
  }, []);

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await register(form);
      router.push("/dashboard");
    } catch (err) {
      setError(err);
      setLoading(false);
    }
  }

  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <Card className="w-full max-w-lg">
          <CardHeader>
            <CardTitle className="text-xl font-semibold">
              Crea il tuo account
            </CardTitle>
            <CardDescription>
              Dopo la registrazione entri subito nella dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              method="POST"
              noValidate
              onSubmit={handleSubmit}
              className="flex flex-col gap-4"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name">Nome</Label>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="given-name"
                    value={form.name}
                    onChange={update}
                    aria-invalid={error?.field === "name"}
                  />
                  <FieldError error={error} field="name" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="surname">Cognome</Label>
                  <Input
                    id="surname"
                    name="surname"
                    autoComplete="family-name"
                    value={form.surname}
                    onChange={update}
                    aria-invalid={error?.field === "surname"}
                  />
                  <FieldError error={error} field="surname" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={update}
                  aria-invalid={error?.field === "email"}
                />
                <FieldError error={error} field="email" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  value={form.password}
                  onChange={update}
                  aria-invalid={error?.field === "password"}
                />
                <p className="text-xs text-muted-foreground">
                  Almeno 15 caratteri.
                </p>
                <FieldError error={error} field="password" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="date_of_birth">Data di nascita</Label>
                <Input
                  id="date_of_birth"
                  name="date_of_birth"
                  type="date"
                  value={form.date_of_birth}
                  onChange={update}
                  aria-invalid={error?.field === "date_of_birth"}
                />
                <p className="text-xs text-muted-foreground">
                  Devi avere almeno 14 anni.
                </p>
                <FieldError error={error} field="date_of_birth" />
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="privacy_accepted"
                    className="mt-0.5"
                    checked={form.privacy_accepted}
                    onCheckedChange={(checked) =>
                      setForm({ ...form, privacy_accepted: checked === true })
                    }
                    aria-invalid={error?.field === "privacy_accepted"}
                  />
                  <Label
                    htmlFor="privacy_accepted"
                    className="leading-normal font-normal"
                  >
                    <span>
                      Ho letto e accetto l&apos;
                      <Link
                        href="/privacy"
                        target="_blank"
                        className="font-medium underline underline-offset-4"
                      >
                        informativa sulla privacy
                      </Link>
                    </span>
                  </Label>
                </div>
                <FieldError error={error} field="privacy_accepted" />
              </div>
              {error && !error.field && (
                <p
                  role="alert"
                  className="rounded-lg border border-destructive px-3 py-2.5 text-sm text-destructive"
                >
                  {error.message}
                </p>
              )}
              <Button type="submit" size="lg" disabled={loading}>
                {loading ? "Creazione in corso..." : "Crea account"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="justify-center text-muted-foreground">
            <p>
              Hai già un account?{" "}
              <Link
                href="/accedi"
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                Accedi
              </Link>
            </p>
          </CardFooter>
        </Card>
      </main>
    </>
  );
}
