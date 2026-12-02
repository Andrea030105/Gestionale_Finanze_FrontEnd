"use client";

import { useLayoutEffect, useState } from "react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { login } from "@/lib/api";

const EMPTY_FORM = { email: "", password: "" };

export default function LoginPage() {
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
      await login(form);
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
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Accedi</CardTitle>
            <CardDescription>
              Bentornato. Inserisci email e password.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              method="POST"
              noValidate
              onSubmit={handleSubmit}
              className="flex flex-col gap-4"
            >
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
                  autoComplete="current-password"
                  value={form.password}
                  onChange={update}
                  aria-invalid={error?.field === "password"}
                />
                <FieldError error={error} field="password" />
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
                {loading ? "Accesso in corso..." : "Accedi"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="justify-center text-muted-foreground">
            <p>
              Non hai un account?{" "}
              <Link
                href="/registrazione"
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                Registrati
              </Link>
            </p>
          </CardFooter>
        </Card>
      </main>
    </>
  );
}
