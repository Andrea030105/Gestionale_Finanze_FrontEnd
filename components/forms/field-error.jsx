export function FieldError({ error, field }) {
  if (error?.field !== field) {
    return null;
  }

  return <p className="text-sm text-destructive">{error.message}</p>;
}
