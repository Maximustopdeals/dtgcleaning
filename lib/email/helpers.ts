export type ContactIntent = "offerte" | "vraag";

export type ContactEmailData = {
  intent: ContactIntent;
  name: string;
  email: string;
  phone: string;
  customerType: string;
  company: string;
  street: string;
  postalCode: string;
  city: string;
  service: string;
  referral: string;
  message: string;
};

export const EMAIL_BRAND = {
  name: "D.T.G. Cleaning",
  website: "https://dtgcleaning.nl",
  email: "info@dtgcleaning.nl",
  phone: "06-34683019",
  phoneLink: "+31634683019",
  navy: "#1a3a52",
  navyDark: "#0F2A57",
  cyan: "#0FA1CF",
  cyanLight: "#63C7E8",
  background: "#f3f6f8",
  text: "#374151",
  muted: "#6b7280",
  border: "#e5e7eb",
} as const;

/**
 * Ontsnapt gebruikersinvoer voordat deze in HTML wordt geplaatst.
 */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Zet tekst veilig om naar HTML.
 * Regeleinden en lege regels blijven zichtbaar behouden.
 */
export function formatMessageHtml(value: string): string {
  const escaped = escapeHtml(value.trim());

  if (!escaped) {
    return "Geen aanvullende toelichting opgegeven.";
  }

  return escaped.replace(/\r\n|\r|\n/g, "<br />");
}

/**
 * Geeft een leesbare tekstversie terug met behoud van alinea's.
 */
export function formatMessageText(value: string): string {
  const trimmed = value.trim();

  return trimmed || "Geen aanvullende toelichting opgegeven.";
}

/**
 * Maakt optionele velden geschikt voor weergave.
 */
export function displayValue(value: string): string {
  const trimmed = value.trim();

  return trimmed || "Niet opgegeven";
}

/**
 * Voorkomt ongewenste regeleinden in e-mailonderwerpen.
 */
export function sanitizeSubject(value: string): string {
  return value.replace(/[\r\n\t]+/g, " ").trim();
}

/**
 * Maakt een Nederlandse postcode consequent op.
 */
export function formatPostalCode(value: string): string {
  const normalized = value.replace(/\s+/g, "").toUpperCase();

  if (normalized.length !== 6) {
    return normalized;
  }

  return `${normalized.slice(0, 4)} ${normalized.slice(4)}`;
}
