import {
  type ContactEmailData,
  EMAIL_BRAND,
  displayValue,
  escapeHtml,
  formatMessageHtml,
  formatMessageText,
  formatPostalCode,
  sanitizeSubject,
} from "@/lib/email/helpers";

type EmailTemplate = {
  subject: string;
  html: string;
  text: string;
};

type DetailRow = {
  label: string;
  value: string;
};

export function createInternalNotification(
  data: ContactEmailData
): EmailTemplate {
  const formattedPostalCode = formatPostalCode(data.postalCode);

  const details: DetailRow[] = [
    { label: "Contactdoel", value: data.intent === "offerte" ? "Vrijblijvende offerteaanvraag" : "Algemene vraag / informatie" },
    { label: "Naam", value: data.name },
    { label: "E-mailadres", value: data.email },
    { label: "Telefoonnummer", value: displayValue(data.phone) },
    { label: "Type klant", value: data.customerType },
    { label: "Bedrijfsnaam", value: displayValue(data.company) },
    { label: "Straat en huisnummer", value: displayValue(data.street) },
    { label: "Postcode", value: formattedPostalCode },
    { label: "Woonplaats", value: data.city },
    { label: "Gewenste dienst", value: data.service },
    { label: "Gevonden via", value: displayValue(data.referral) },
  ];

  const htmlRows = details
    .map(
      ({ label, value }) => `
        <tr>
          <td style="width:38%;padding:13px 15px;border-bottom:1px solid ${EMAIL_BRAND.border};color:${EMAIL_BRAND.muted};font-size:13px;line-height:1.5;vertical-align:top;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:13px 15px;border-bottom:1px solid ${EMAIL_BRAND.border};color:${EMAIL_BRAND.text};font-size:14px;line-height:1.6;font-weight:600;vertical-align:top;word-break:break-word;">
            ${escapeHtml(value)}
          </td>
        </tr>
      `
    )
    .join("");

  const textRows = details
    .map(({ label, value }) => `${label}: ${value}`)
    .join("\n");

  const safeName = sanitizeSubject(data.name);
  const isQuoteRequest = data.intent === "offerte";
  const requestType = isQuoteRequest
    ? "Vrijblijvende offerteaanvraag"
    : "Algemene vraag / informatie";
  const requestHeading = isQuoteRequest
    ? "Nieuwe offerteaanvraag"
    : "Nieuw contactbericht";
  const subject = `${isQuoteRequest ? "Nieuwe offerteaanvraag" : "Nieuwe vraag"} van ${safeName}`;

  const html = `
<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light" />
  <title>${requestHeading}</title>
</head>
<body style="margin:0;padding:0;background-color:${EMAIL_BRAND.background};font-family:Arial,Helvetica,sans-serif;color:${EMAIL_BRAND.text};">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:${EMAIL_BRAND.background};">
    <tr>
      <td align="center" style="padding:36px 16px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:680px;background-color:#ffffff;border:1px solid ${EMAIL_BRAND.border};border-radius:12px;overflow:hidden;">

          <!-- Header -->
          <tr>
            <td style="padding:30px 32px;background-color:${EMAIL_BRAND.navyDark};">
              <p style="margin:0 0 12px;color:${EMAIL_BRAND.cyanLight};font-size:12px;font-weight:700;letter-spacing:2px;">
                D.T.G. CLEANING
              </p>
              <h1 style="margin:0;color:#ffffff;font-size:25px;line-height:1.35;font-weight:700;">
                ${requestHeading}
              </h1>
              <p style="margin:12px 0 0;color:#dbe7ef;font-size:14px;line-height:1.7;">
                ${isQuoteRequest ? "Er is een nieuwe offerteaanvraag ontvangen via de website." : "Er is een nieuw bericht ontvangen via de website."}
              </p>
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-top:22px;">
                <tr>
                  <td style="padding:8px 13px;background-color:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.2);border-radius:5px;color:#ffffff;font-size:12px;font-weight:600;">
                    ${escapeHtml(requestType)} · ${escapeHtml(data.service)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Intro -->
          <tr>
            <td style="padding:28px 32px 8px;">
              <p style="margin:0;color:${EMAIL_BRAND.text};font-size:15px;line-height:1.7;">
                Er is een nieuwe aanvraag binnengekomen van
                <strong>${escapeHtml(data.name)}</strong>.
                Hieronder vindt u alle gegevens overzichtelijk bij elkaar.
              </p>
            </td>
          </tr>

          <!-- Contact en aanvraaggegevens -->
          <tr>
            <td style="padding:22px 32px 10px;">
              <h2 style="margin:0 0 14px;color:${EMAIL_BRAND.navy};font-size:17px;line-height:1.4;">
                Gegevens van de aanvrager
              </h2>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid ${EMAIL_BRAND.border};border-radius:8px;border-collapse:separate;border-spacing:0;overflow:hidden;">
                ${htmlRows}
              </table>
            </td>
          </tr>

          <!-- Bericht -->
          <tr>
            <td style="padding:22px 32px 30px;">
              <h2 style="margin:0 0 13px;color:${EMAIL_BRAND.navy};font-size:17px;line-height:1.4;">
                ${isQuoteRequest ? "Toelichting bij de offerteaanvraag" : "Vraag of bericht van de klant"}
              </h2>
              <div style="padding:20px;background-color:#f5f9fb;border:1px solid #e1edf2;border-left:4px solid ${EMAIL_BRAND.cyan};border-radius:6px;color:${EMAIL_BRAND.text};font-size:14px;line-height:1.9;overflow-wrap:anywhere;">
                ${formatMessageHtml(data.message)}
              </div>
            </td>
          </tr>

          <!-- Reply CTA -->
          <tr>
            <td style="padding:0 32px 30px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td align="center" bgcolor="${EMAIL_BRAND.navy}" style="border-radius:6px;">
                    <a href="mailto:${escapeHtml(data.email)}?subject=${encodeURIComponent(`Reactie op uw aanvraag bij ${EMAIL_BRAND.name}`)}" style="display:inline-block;padding:13px 20px;color:#ffffff;font-size:13px;font-weight:700;text-decoration:none;">
                      Beantwoord deze aanvraag
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:21px 32px;background-color:#f7f9fa;border-top:1px solid ${EMAIL_BRAND.border};">
              <p style="margin:0;color:${EMAIL_BRAND.muted};font-size:12px;line-height:1.7;">
                Dit bericht is automatisch verzonden via het contactformulier van
                <a href="${EMAIL_BRAND.website}" style="color:${EMAIL_BRAND.navy};text-decoration:none;font-weight:600;">
                  dtgcleaning.nl
                </a>.
              </p>
              <p style="margin:7px 0 0;color:${EMAIL_BRAND.muted};font-size:12px;line-height:1.7;">
                ${EMAIL_BRAND.name} · ${EMAIL_BRAND.phone}
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = `
D.T.G. CLEANING
${requestHeading.toUpperCase()}

${isQuoteRequest ? "Er is een nieuwe offerteaanvraag ontvangen via de website." : "Er is een nieuw bericht ontvangen via de website."}

GEGEVENS VAN DE AANVRAGER
${textRows}

BERICHT VAN DE KLANT
${formatMessageText(data.message)}

---
Beantwoord deze aanvraag via: ${data.email}

${EMAIL_BRAND.name}
${EMAIL_BRAND.website}
${EMAIL_BRAND.phone}
  `.trim();

  return {
    subject,
    html,
    text,
  };
}
