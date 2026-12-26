import type { ContactEmailData } from "@/lib/email/helpers";
import {
  EMAIL_BRAND,
  displayValue,
  escapeHtml,
  formatMessageHtml,
  formatMessageText,
  formatPostalCode,
} from "@/lib/email/helpers";

type CustomerConfirmationEmail = {
  subject: string;
  html: string;
  text: string;
};

export function createCustomerConfirmation(
  data: ContactEmailData,
): CustomerConfirmationEmail {
  const isQuoteRequest = data.intent === "offerte";
  const requestLabel = isQuoteRequest ? "offerteaanvraag" : "bericht";
  const subject = isQuoteRequest
    ? "We hebben uw offerteaanvraag ontvangen | D.T.G. Cleaning"
    : "We hebben uw bericht ontvangen | D.T.G. Cleaning";

  const name = escapeHtml(displayValue(data.name));
  const service = escapeHtml(displayValue(data.service));
  const city = escapeHtml(displayValue(data.city));
  const messageHtml = formatMessageHtml(data.message);
  const messageText = formatMessageText(data.message);

  const html = `
<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:${EMAIL_BRAND.background};font-family:Arial,Helvetica,sans-serif;color:${EMAIL_BRAND.text};">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:${EMAIL_BRAND.background};">
    <tr>
      <td align="center" style="padding:36px 16px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:620px;background-color:#ffffff;border:1px solid ${EMAIL_BRAND.border};">
          <tr>
            <td style="padding:30px 36px;background-color:${EMAIL_BRAND.navyDark};">
              <p style="margin:0;color:#ffffff;font-size:21px;font-weight:700;letter-spacing:0.4px;">
                D.T.G. Cleaning
              </p>
              <p style="margin:8px 0 0;color:${EMAIL_BRAND.cyanLight};font-size:12px;letter-spacing:1.5px;text-transform:uppercase;">
                Schoonmaak met aandacht
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:38px 36px 20px;">
              <p style="margin:0 0 12px;color:${EMAIL_BRAND.cyan};font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;">
                ${isQuoteRequest ? "Offerteaanvraag ontvangen" : "Bericht ontvangen"}
              </p>

              <h1 style="margin:0 0 18px;color:${EMAIL_BRAND.navyDark};font-size:27px;line-height:1.3;font-weight:700;">
                Bedankt voor uw bericht, ${name}.
              </h1>

              <p style="margin:0 0 16px;font-size:15px;line-height:1.8;color:${EMAIL_BRAND.text};">
                ${isQuoteRequest
                  ? "We hebben uw offerteaanvraag in goede orde ontvangen. Bedankt voor uw interesse in D.T.G. Cleaning."
                  : "We hebben uw bericht in goede orde ontvangen. Bedankt dat u contact heeft opgenomen met D.T.G. Cleaning."}
              </p>

              <p style="margin:0;font-size:15px;line-height:1.8;color:${EMAIL_BRAND.text};">
                ${isQuoteRequest
                  ? "We bekijken uw offerteaanvraag zorgvuldig en nemen persoonlijk contact met u op."
                  : "We lezen uw bericht zorgvuldig en nemen persoonlijk contact met u op."}
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:12px 36px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f5f8fa;border-left:4px solid ${EMAIL_BRAND.cyan};">
                <tr>
                  <td style="padding:20px 22px;">
                    <p style="margin:0 0 15px;color:${EMAIL_BRAND.navyDark};font-size:15px;font-weight:700;">
                      ${isQuoteRequest ? "Uw offerteaanvraag in het kort" : "Uw bericht in het kort"}
                    </p>

                    <p style="margin:0 0 9px;font-size:13px;line-height:1.6;color:${EMAIL_BRAND.muted};">
                      <strong style="color:${EMAIL_BRAND.text};">Dienst</strong><br />
                      ${service}
                    </p>

                    <p style="margin:0;font-size:13px;line-height:1.6;color:${EMAIL_BRAND.muted};">
                      <strong style="color:${EMAIL_BRAND.text};">Plaats</strong><br />
                      ${city}
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          ${
            data.message.trim()
              ? `
          <tr>
            <td style="padding:0 36px 28px;">
              <p style="margin:0 0 10px;color:${EMAIL_BRAND.navyDark};font-size:14px;font-weight:700;">
                Uw toelichting
              </p>
              <div style="padding:18px 20px;background-color:#ffffff;border:1px solid ${EMAIL_BRAND.border};font-size:14px;line-height:1.8;color:${EMAIL_BRAND.text};">
                ${messageHtml}
              </div>
            </td>
          </tr>
          `
              : ""
          }

          <tr>
            <td style="padding:0 36px 36px;">
              <p style="margin:0 0 12px;font-size:14px;line-height:1.7;color:${EMAIL_BRAND.text};">
                Heeft u in de tussentijd een vraag? U kunt rechtstreeks contact met ons opnemen.
              </p>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="padding:12px 18px;background-color:${EMAIL_BRAND.cyan};">
                    <a href="tel:${EMAIL_BRAND.phoneLink}" style="color:#ffffff;text-decoration:none;font-size:14px;font-weight:700;">
                      Bel ${EMAIL_BRAND.phone}
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin:25px 0 0;font-size:14px;line-height:1.7;color:${EMAIL_BRAND.text};">
                Met vriendelijke groet,<br />
                <strong style="color:${EMAIL_BRAND.navyDark};">D.T.G. Cleaning</strong>
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:24px 36px;background-color:${EMAIL_BRAND.navyDark};">
              <p style="margin:0 0 8px;color:#ffffff;font-size:13px;font-weight:700;">
                D.T.G. Cleaning
              </p>
              <p style="margin:0 0 6px;color:#d5e0e8;font-size:12px;line-height:1.7;">
                ${EMAIL_BRAND.phone} · ${EMAIL_BRAND.email}
              </p>
              <p style="margin:0;color:#d5e0e8;font-size:12px;line-height:1.7;">
                <a href="${EMAIL_BRAND.website}" style="color:${EMAIL_BRAND.cyanLight};text-decoration:none;">
                  dtgcleaning.nl
                </a>
              </p>
            </td>
          </tr>
        </table>

        <p style="max-width:580px;margin:18px auto 0;color:${EMAIL_BRAND.muted};font-size:11px;line-height:1.6;text-align:center;">
          Dit is een automatische bevestiging van uw ${requestLabel} bij D.T.G. Cleaning.
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    "D.T.G. Cleaning",
    "Schoonmaak met aandacht",
    "",
    `Bedankt voor uw ${requestLabel}, ${displayValue(data.name)}.`,
    "",
    isQuoteRequest
      ? "We hebben uw offerteaanvraag in goede orde ontvangen. Bedankt voor uw interesse in D.T.G. Cleaning."
      : "We hebben uw bericht in goede orde ontvangen. Bedankt dat u contact heeft opgenomen met D.T.G. Cleaning.",
    isQuoteRequest
      ? "We bekijken uw offerteaanvraag zorgvuldig en nemen persoonlijk contact met u op."
      : "We lezen uw bericht zorgvuldig en nemen persoonlijk contact met u op.",
    "",
    isQuoteRequest ? "UW OFFERTEAANVRAAG IN HET KORT" : "UW BERICHT IN HET KORT",
    `Dienst: ${displayValue(data.service)}`,
    `Plaats: ${displayValue(data.city)}`,
    ...(data.message.trim()
      ? ["", "UW TOELICHTING", messageText]
      : []),
    "",
    "Heeft u in de tussentijd een vraag?",
    `Telefoon: ${EMAIL_BRAND.phone}`,
    `E-mail: ${EMAIL_BRAND.email}`,
    `Website: ${EMAIL_BRAND.website}`,
    "",
    "Met vriendelijke groet,",
    "D.T.G. Cleaning",
  ].join("\n");

  return { subject, html, text };
}
