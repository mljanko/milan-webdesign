export type ContactErrors = Partial<Record<"name" | "email" | "website" | "nachricht", string>>;

export function normalizeWebsite(value: string): string {
  if (!value) return "";
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    if (!/^https?:$/.test(url.protocol) || !url.hostname.includes(".") || url.username || url.password) return "";
    return url.toString();
  } catch {
    return "";
  }
}

export function validateContact(values: { name: string; email: string; website: string; nachricht: string }): ContactErrors {
  const errors: ContactErrors = {};
  if (!values.name.trim()) errors.name = "Bitte geben Sie Ihren Namen ein.";
  else if (values.name.length > 150) errors.name = "Bitte kürzen Sie Ihren Namen auf höchstens 150 Zeichen.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()) || values.email.length > 254) errors.email = "Bitte geben Sie eine gültige E-Mail-Adresse ein.";
  if (values.website && (values.website.length > 2048 || !normalizeWebsite(values.website.trim()))) errors.website = "Bitte geben Sie eine gültige Website-Adresse ein, zum Beispiel meinefirma.ch.";
  if (!values.nachricht.trim()) errors.nachricht = "Bitte schreiben Sie eine kurze Nachricht.";
  else if (values.nachricht.length > 10000) errors.nachricht = "Bitte kürzen Sie Ihre Nachricht auf höchstens 10'000 Zeichen.";
  return errors;
}
