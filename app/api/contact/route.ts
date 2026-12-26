import { NextResponse } from "next/server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { Resend } from "resend";

import {
  type ContactEmailData,
  formatPostalCode,
} from "@/lib/email/helpers";
import { createInternalNotification } from "@/lib/email/templates/internal-notification";
import { createCustomerConfirmation } from "@/lib/email/templates/customer-confirmation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_REQUEST_SIZE = 16_384;

const CUSTOMER_TYPES: Record<string, string> = {
  particulier: "Particulier",
  zakelijk: "Zakelijk",
};

const SERVICES: Record<string, string> = {
  glasbewassing: "Glasbewassing",
  gevelreiniging: "Gevelreiniging",
  zonnepanelen: "Reiniging van zonnepanelen",
  dakgootonderhoud: "Dakgootonderhoud",
  overig: "Overige schoonmaakwerkzaamheden",
};

const REFERRAL_SOURCES: Record<string, string> = {
  google: "Google",
  "mond-tot-mond": "Mond-tot-mondreclame",
  buren: "Via buren",
  herhaalklant: "Terugkerende klant",
  overig: "Anders",
};

function getString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function isPlainObject(
  value: unknown,
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");

  const ip = forwardedFor?.split(",")[0]?.trim() || realIp?.trim();

  return ip && ip.length <= 64 ? ip : "unknown";
}

function getEnvironmentVariables() {
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (!resendApiKey || !redisUrl || !redisToken) {
    return null;
  }

  // Voorkomt onder andere het per ongeluk opslaan van de variabelenaam
  // als onderdeel van de daadwerkelijke API-key.
  if (
    resendApiKey.startsWith("RESEND_API_KEY") ||
    resendApiKey.startsWith('"') ||
    resendApiKey.startsWith("'")
  ) {
    return null;
  }

  if (
    redisUrl.startsWith('"') ||
    redisUrl.startsWith("'") ||
    redisToken.startsWith('"') ||
    redisToken.startsWith("'")
  ) {
    return null;
  }

  try {
    const parsedUrl = new URL(redisUrl);

    if (parsedUrl.protocol !== "https:") {
      return null;
    }
  } catch {
    return null;
  }

  return {
    resendApiKey,
    redisUrl,
    redisToken,
  };
}

function getRateLimitResponse(reset: number) {
  const retryAfter = Math.max(
    1,
    Math.ceil((reset - Date.now()) / 1000),
  );

  return NextResponse.json(
    {
      success: false,
      message:
        "U heeft tijdelijk te veel aanvragen verstuurd. Probeer het over enkele minuten opnieuw.",
    },
    {
      status: 429,
      headers: {
        "Retry-After": String(retryAfter),
      },
    },
  );
}

export async function POST(request: Request) {
  const contentLength = Number(
    request.headers.get("content-length") || 0,
  );

  if (contentLength > MAX_REQUEST_SIZE) {
    return NextResponse.json(
      {
        success: false,
        message: "Uw aanvraag is te groot.",
      },
      { status: 413 },
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "De aanvraag kon niet worden gelezen.",
      },
      { status: 400 },
    );
  }

  if (!isPlainObject(body)) {
    return NextResponse.json(
      {
        success: false,
        message: "Ongeldige aanvraag.",
      },
      { status: 400 },
    );
  }

  // Honeypot: echte bezoekers zien dit veld niet.
  // Een ingevuld veld wordt stilzwijgend als geslaagd afgehandeld.
  const honeypot = getString(body.website);

  if (honeypot) {
    return NextResponse.json({
      success: true,
      message:
        "Uw aanvraag is succesvol ontvangen. Ik neem persoonlijk contact met u op.",
    });
  }

  const environment = getEnvironmentVariables();

  if (!environment) {
    console.error(
      "Contactformulier: vereiste serverconfiguratie ontbreekt of is ongeldig.",
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Het formulier is momenteel niet beschikbaar. Neem alstublieft telefonisch contact met ons op.",
      },
      { status: 503 },
    );
  }

  // Rate limiting per IP-adres: maximaal 5 aanvragen per 10 minuten.
  // Als Upstash niet bereikbaar is, wordt de aanvraag niet doorgelaten.
  try {
    const redis = new Redis({
      url: environment.redisUrl,
      token: environment.redisToken,
    });

    const ratelimit = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, "10 m"),
      prefix: "dtgcleaning:contact",
    });

    const rateLimitResult = await ratelimit.limit(
      getClientIp(request),
    );

    if (!rateLimitResult.success) {
      return getRateLimitResponse(rateLimitResult.reset);
    }
  } catch (error) {
    console.error(
      "Contactformulier: rate-limitingservice is niet beschikbaar.",
      error instanceof Error ? error.name : "Unknown error",
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Het formulier is tijdelijk niet beschikbaar. Probeer het later opnieuw of neem telefonisch contact met ons op.",
      },
      { status: 503 },
    );
  }

  const intent = getString(body.intent);
  const name = getString(body.name);
  const email = getString(body.email).toLowerCase();
  const phone = getString(body.phone);
  const customerType = getString(body.customerType);
  const company = getString(body.company);
  const street = getString(body.street);
  const postalCode = formatPostalCode(getString(body.postalCode));
  const city = getString(body.city);
  const service = getString(body.service);
  const referral = getString(body.referral);
  const message = getString(body.message);

  // Het doel van het contact is verplicht en wordt server-side gevalideerd.
  if (intent !== "offerte" && intent !== "vraag") {
    return NextResponse.json(
      {
        success: false,
        message: "Kies alstublieft of u een offerte wilt aanvragen of een vraag heeft.",
      },
      { status: 400 },
    );
  }

  // Verplichte velden.
  if (
    !name ||
    !email ||
    !customerType ||
    !postalCode ||
    !city ||
    !service
  ) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Vul alstublieft alle verplichte velden in.",
      },
      { status: 400 },
    );
  }

  // Maximale veldlengtes.
  const fieldLengths: Record<string, number> = {
    name: 120,
    email: 254,
    phone: 25,
    customerType: 30,
    company: 150,
    street: 150,
    postalCode: 7,
    city: 100,
    service: 50,
    referral: 50,
    message: 3000,
  };

  const fields: Record<string, string> = {
    name,
    email,
    phone,
    customerType,
    company,
    street,
    postalCode,
    city,
    service,
    referral,
    message,
  };

  for (const [field, value] of Object.entries(fields)) {
    if (value.length > fieldLengths[field]) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Een of meer ingevulde velden zijn te lang. Controleer uw gegevens.",
        },
        { status: 400 },
      );
    }
  }

  if (!isValidEmail(email)) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Vul alstublieft een geldig e-mailadres in.",
      },
      { status: 400 },
    );
  }

  if (!CUSTOMER_TYPES[customerType]) {
    return NextResponse.json(
      {
        success: false,
        message: "Selecteer een geldig type klant.",
      },
      { status: 400 },
    );
  }

  if (!/^[1-9][0-9]{3}\s?[A-Z]{2}$/.test(postalCode)) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Vul alstublieft een geldige Nederlandse postcode in.",
      },
      { status: 400 },
    );
  }

  if (!SERVICES[service]) {
    return NextResponse.json(
      {
        success: false,
        message: "Selecteer een geldige dienst.",
      },
      { status: 400 },
    );
  }

  if (referral && !REFERRAL_SOURCES[referral]) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Selecteer een geldige antwoordoptie bij de herkomst van uw aanvraag.",
      },
      { status: 400 },
    );
  }

  const emailData: ContactEmailData = {
    intent,
    name,
    email,
    phone,
    customerType: CUSTOMER_TYPES[customerType],
    company,
    street,
    postalCode,
    city,
    service: SERVICES[service],
    referral: referral
      ? REFERRAL_SOURCES[referral]
      : "",
    message,
  };

  const resend = new Resend(environment.resendApiKey);

  // 1. Eerst de interne aanvraag versturen.
  const internalEmail = createInternalNotification(emailData);

  try {
    const internalResult = await resend.emails.send({
      from: "D.T.G. Cleaning <info@dtgcleaning.nl>",
      to: ["info@dtgcleaning.nl"],
      replyTo: email,
      subject: internalEmail.subject,
      html: internalEmail.html,
      text: internalEmail.text,
    });

    if (internalResult.error) {
      console.error(
        "Contactformulier: interne e-mail kon niet worden verstuurd.",
        internalResult.error.name,
      );

      return NextResponse.json(
        {
          success: false,
          message:
            "Uw aanvraag kon op dit moment niet worden verstuurd. Probeer het later opnieuw of neem telefonisch contact met ons op.",
        },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error(
      "Contactformulier: fout bij versturen interne e-mail.",
      error instanceof Error ? error.name : "Unknown error",
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Uw aanvraag kon op dit moment niet worden verstuurd. Probeer het later opnieuw of neem telefonisch contact met ons op.",
      },
      { status: 502 },
    );
  }

  // 2. Daarna afzonderlijk de klantbevestiging versturen.
  // Een fout in deze tweede e-mail maakt de ontvangen aanvraag niet ongeldig.
  const customerEmail = createCustomerConfirmation(emailData);

  try {
    const customerResult = await resend.emails.send({
      from: "D.T.G. Cleaning <info@dtgcleaning.nl>",
      to: [email],
      replyTo: "info@dtgcleaning.nl",
      subject: customerEmail.subject,
      html: customerEmail.html,
      text: customerEmail.text,
    });

    if (customerResult.error) {
      console.error(
        "Contactformulier: klantbevestiging kon niet worden verstuurd.",
        customerResult.error.name,
      );
    }
  } catch (error) {
    console.error(
      "Contactformulier: fout bij versturen klantbevestiging.",
      error instanceof Error ? error.name : "Unknown error",
    );
  }

  return NextResponse.json({
    success: true,
    message:
      intent === "offerte"
        ? "Uw offerteaanvraag is succesvol ontvangen. Ik neem persoonlijk contact met u op."
        : "Uw bericht is succesvol ontvangen. Ik neem persoonlijk contact met u op.",
  });
}
