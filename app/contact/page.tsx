"use client";

import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BackToTop from "@/components/BackToTop";

import {
  Suspense,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useSearchParams } from "next/navigation";

import {
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  CheckCircle,
  AlertCircle,
  Loader2,
  MessageCircle,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

type ContactIntent = "" | "offerte" | "vraag";

type FormData = {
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
  website: string;
};

const initialFormData: FormData = {
  intent: "",
  name: "",
  email: "",
  phone: "",
  customerType: "",
  company: "",
  street: "",
  postalCode: "",
  city: "",
  service: "",
  referral: "",
  message: "",
  website: "",
};

const faqs = [
  {
    question: "Bij welk weer kan glasbewassing niet doorgaan?",
    answer:
      "Bij extreme weersomstandigheden, zoals zware regenval, harde wind of onweer, kan glasbewassing niet verantwoord zijn. In dat geval bespreek ik met u een passend alternatief moment.",
  },
  {
    question: "Wat doet vorst met glasbewassing?",
    answer:
      "Bij vorst kan glasbewassing minder veilig en minder effectief zijn. Daarom beoordeel ik de omstandigheden vooraf. Als het werk niet verantwoord kan worden uitgevoerd, plannen we in overleg een ander moment.",
  },
  {
    question: "Hoe vaak moet ik mijn ramen laten wassen?",
    answer:
      "Dat bepaalt u zelf. Of het nu om uw woning of bedrijfspand gaat, u kiest hoe vaak u de ramen wilt laten reinigen. Wilt u advies over een passend onderhoudsschema? Dan bespreek ik graag samen met u de mogelijkheden. Zo stemmen we de frequentie af op uw wensen, de situatie en uw budget.",
  },
  {
    question: "Werkt u ook in het weekend?",
    answer:
      "Mijn werkzaamheden plan ik in overleg met u. Heeft u een specifieke voorkeur voor een dag of tijdstip? Dan bespreek ik graag wat mogelijk is.",
  },
  {
    question: "Hoe kan ik een offerte aanvragen?",
    answer:
      "U kunt een offerte aanvragen via het contactformulier op deze pagina, telefonisch of per e-mail. Ik neem persoonlijk contact met u op om uw wensen en de werkzaamheden te bespreken.",
  },
  {
    question: "Wat zijn uw betaalvoorwaarden?",
    answer:
      "De prijs en betaalafspraken bespreek ik vooraf met u. Zo weet u waar u aan toe bent voordat de werkzaamheden worden uitgevoerd.",
  },
  {
    question: "Heeft u een aansprakelijkheidsverzekering?",
    answer:
      "Mijn werkzaamheden zijn verzekerd via een aansprakelijkheidsverzekering. De precieze dekking is afhankelijk van de polisvoorwaarden.",
  },
  {
    question: "Gebruikt u milieuverantwoorde schoonmaakmiddelen?",
    answer:
      "Bij de keuze van schoonmaakmiddelen houd ik rekening met de werkzaamheden en de ondergrond. Voor glasbewassing maak ik onder andere gebruik van osmosewater. Dit is gezuiverd water dat geschikt is voor het reinigen van glas.",
  },
  {
    question: "Hoe lang van tevoren moet ik een afspraak plannen?",
    answer:
      "Dat hangt af van de werkzaamheden en mijn beschikbare planning. Neem gerust contact met mij op. Dan bespreken we uw wensen en kijken we samen naar een geschikt moment.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const inputClassName =
  "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none transition-all focus:border-[#1a3a52] focus:ring-2 focus:ring-[#1a3a52]/20";

const requiredLabel = (
  <>
    <span className="text-red-600" aria-hidden="true">
      *
    </span>
    <span className="sr-only"> verplicht</span>
  </>
);

const optionalLabel = (
  <span className="ml-1 text-xs font-normal text-gray-400">
    (optioneel)
  </span>
);

function ContactPageContent({
  initialIntent,
}: {
  initialIntent: ContactIntent;
}) {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [formData, setFormData] = useState<FormData>(() => ({
    ...initialFormData,
    intent: initialIntent,
  }));

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const [statusMessage, setStatusMessage] = useState("");

  const faqId = useId();
  const statusRef = useRef<HTMLDivElement>(null);

  // Breng succes- en foutmeldingen automatisch in beeld.
  useEffect(() => {
    if (status !== "success" && status !== "error") return;

    const statusElement = statusRef.current;

    if (!statusElement) return;

    statusElement.focus({ preventScroll: true });

    statusElement.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "center",
    });
  }, [status]);

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.currentTarget;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (status === "error") {
      setStatus("idle");
      setStatusMessage("");
    }
  };


  const handleIntentChange = (event: ChangeEvent<HTMLInputElement>) => {
    const intent = event.currentTarget.value as ContactIntent;

    setFormData((previous) => ({
      ...previous,
      intent,
    }));

    if (status === "error") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (status === "loading") return;

    setStatus("loading");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && data.success) {
        setStatusMessage(
          data.message || "Uw aanvraag is succesvol ontvangen.",
        );

        setStatus("success");
      } else {
        setStatusMessage(
          data.message ||
            "Er is iets misgegaan. Controleer uw gegevens en probeer het opnieuw.",
        );

        setStatus("error");
      }
    } catch {
      setStatusMessage(
        "Er is een netwerkfout opgetreden. Probeer het later opnieuw of neem telefonisch contact op via 06-34683019.",
      );

      setStatus("error");
    }
  };

  const toggleFAQ = (index: number) => {
    setOpenFAQ((current) => (current === index ? null : index));
  };

  const resetForm = () => {
    setStatus("idle");
    setStatusMessage("");
    setFormData({
      ...initialFormData,
      intent: initialIntent,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      {/* Hero */}
      <section
        className="relative isolate overflow-hidden bg-[#0F2A57] text-white"
        aria-labelledby="contact-hero-title"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-40 h-[480px] w-[480px] rounded-full bg-[#0FA1CF]/15 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 -left-32 h-[420px] w-[420px] rounded-full bg-white/[0.06] blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
            <div className="max-w-3xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 text-xs font-semibold tracking-[0.16em] text-white/90">
                <span className="h-2 w-2 rounded-full bg-[#0FA1CF]" />
                PERSOONLIJK CONTACT
              </div>

              <h1
                id="contact-hero-title"
                className="max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl"
              >
                Laten we kennismaken.
                <span className="mt-2 block text-[#63C7E8]">
                  Ik help u graag verder.
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
                Heeft u een vraag of wilt u weten wat uw
                schoonmaakwerkzaamheden kosten? Vertel mij wat u nodig heeft.
                Ik bespreek graag persoonlijk met u de mogelijkheden.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href="#offerteformulier"
                  onClick={() =>
                    setFormData((previous) => ({
                      ...previous,
                      intent: "offerte",
                    }))
                  }
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#0FA1CF] px-7 py-4 font-semibold text-white shadow-lg shadow-black/10 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0D91BA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2A57]"
                >
                  Vrijblijvend offerte aanvragen
                  <ChevronDown className="h-5 w-5" aria-hidden="true" />
                </a>

                <a
                  href="tel:+31634683019"
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-4 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  06-34683019
                </a>
              </div>
            </div>

            <div className="relative lg:justify-self-end lg:w-full lg:max-w-md">
              <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-7 shadow-2xl shadow-black/10 backdrop-blur-sm sm:p-9">
                <span className="text-sm font-medium tracking-wide text-[#63C7E8]">
                  D.T.G. CLEANING
                </span>

                <h2 className="mt-4 text-2xl font-bold leading-snug sm:text-3xl">
                  Persoonlijk contact. Duidelijke afspraken.
                </h2>

                <p className="mt-4 text-sm leading-7 text-white/70 sm:text-base">
                  Geen ingewikkelde stappen. U bespreekt uw wensen rechtstreeks
                  met mij. Samen kijken we naar de werkzaamheden en een
                  passende aanpak.
                </p>

                <div className="my-7 h-px bg-white/15" />

                <ul className="space-y-4">
                  <li className="flex items-center gap-3 text-sm text-white/90">
                    <CheckCircle
                      className="h-5 w-5 shrink-0 text-[#63C7E8]"
                      aria-hidden="true"
                    />
                    Rechtstreeks contact
                  </li>

                  <li className="flex items-center gap-3 text-sm text-white/90">
                    <CheckCircle
                      className="h-5 w-5 shrink-0 text-[#63C7E8]"
                      aria-hidden="true"
                    />
                    Vooraf duidelijkheid over de werkzaamheden
                  </li>

                  <li className="flex items-center gap-3 text-sm text-white/90">
                    <CheckCircle
                      className="h-5 w-5 shrink-0 text-[#63C7E8]"
                      aria-hidden="true"
                    />
                    Vrijblijvend uw mogelijkheden bespreken
                  </li>
                </ul>
              </div>

              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 -z-10 h-24 w-24 rounded-2xl border border-[#0FA1CF]/40"
              />
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />
      </section>

      {/* Contact en formulier */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Contactinformatie */}
          <div className="space-y-8">
            <div>
              <h2 className="mb-3 text-2xl font-bold text-[#1a3a52]">
                Ik help u graag verder
              </h2>

              <p className="mb-7 leading-relaxed text-gray-600">
                Heeft u liever rechtstreeks contact? U kunt mij telefonisch
                bereiken of een e-mail sturen. Ik bespreek graag uw vraag of
                offerteaanvraag.
              </p>

              <div className="space-y-5">
                <a
                  href="tel:+31634683019"
                  className="group flex items-center gap-4 text-gray-700 transition-colors hover:text-[#1a3a52]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1a3a52]/10 transition-colors group-hover:bg-[#1a3a52]/20">
                    <Phone className="h-5 w-5 text-[#1a3a52]" />
                  </span>

                  <span>
                    <span className="block text-sm text-gray-500">
                      Telefonisch contact
                    </span>
                    <span className="font-semibold">06-34683019</span>
                  </span>
                </a>

                <a
                  href="mailto:info@dtgcleaning.nl"
                  className="group flex items-center gap-4 text-gray-700 transition-colors hover:text-[#1a3a52]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1a3a52]/10 transition-colors group-hover:bg-[#1a3a52]/20">
                    <Mail className="h-5 w-5 text-[#1a3a52]" />
                  </span>

                  <span>
                    <span className="block text-sm text-gray-500">
                      E-mail
                    </span>
                    <span className="font-semibold">
                      info@dtgcleaning.nl
                    </span>
                  </span>
                </a>

                <div className="flex items-center gap-4 text-gray-700">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1a3a52]/10">
                    <MapPin className="h-5 w-5 text-[#1a3a52]" />
                  </span>

                  <span>
                    <span className="block text-sm text-gray-500">
                      Werkgebied
                    </span>
                    <span className="font-semibold">
                      Putten, Nijkerk en omgeving
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Werkgebied */}
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-[#1a3a52]">
                <MapPin className="h-5 w-5" />
                Werkzaam in de regio
              </h3>

              <div className="flex flex-wrap gap-2">
                {[
                  "Putten",
                  "Nijkerk",
                  "Barneveld",
                  "Ermelo",
                  "Harderwijk",
                  "Voorthuizen",
                ].map((place) => (
                  <span
                    key={place}
                    className="rounded-full bg-gray-100 px-3 py-1.5 text-sm text-gray-700"
                  >
                    {place}
                  </span>
                ))}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-gray-500">
                Twijfelt u of uw plaats binnen mijn werkgebied valt? Neem
                gerust contact op om de mogelijkheden te bespreken.
              </p>
            </div>

            {/* Vertrouwen */}
            <div className="flex items-start gap-3 rounded-xl border border-[#1a3a52]/10 bg-[#1a3a52]/5 p-5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#1a3a52]" />

              <div>
                <p className="font-semibold text-[#1a3a52]">
                  Persoonlijk en vrijblijvend
                </p>

                <p className="mt-1 text-sm leading-relaxed text-gray-600">
                  U heeft rechtstreeks contact met mij. Ik bespreek uw wensen
                  en de werkzaamheden vooraf, zodat duidelijk is wat u kunt
                  verwachten.
                </p>
              </div>
            </div>

            {/* FAQ */}
            <div>
              <h2 className="mb-3 text-2xl font-bold text-[#1a3a52]">
                Veelgestelde vragen
              </h2>

              <p className="mb-5 text-sm leading-relaxed text-gray-600">
                Heeft u vragen over mijn werkzaamheden, planning of
                werkwijze? Misschien vindt u hieronder alvast het antwoord.
              </p>

              <div className="space-y-3">
                {faqs.map((faq, index) => {
                  const isOpen = openFAQ === index;
                  const answerId = `${faqId}-answer-${index}`;

                  return (
                    <div
                      key={faq.question}
                      className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm"
                    >
                      <button
                        type="button"
                        onClick={() => toggleFAQ(index)}
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        className="flex w-full items-center justify-between gap-4 p-4 text-left transition-colors hover:bg-gray-50"
                      >
                        <span className="text-sm font-semibold text-gray-900 md:text-base">
                          {faq.question}
                        </span>

                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#1a3a52] transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div
                          id={answerId}
                          className="px-4 pb-4 text-sm leading-relaxed text-gray-600"
                        >
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Offerteformulier */}
          <div className="lg:sticky lg:top-24">
            <div
              id="offerteformulier"
              className="scroll-mt-28 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8"
            >
              <div className="mb-7">
                <span className="mb-3 inline-block rounded-full bg-[#1a3a52]/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#1a3a52]">
                  {formData.intent === "offerte"
                    ? "VRIJBLIJVENDE OFFERTE"
                    : formData.intent === "vraag"
                      ? "VRAAG OF INFORMATIE"
                      : "CONTACT OPNEMEN"}
                </span>

                <h2 className="mb-2 text-2xl font-bold text-[#1a3a52]">
                  {status === "success"
                    ? formData.intent === "offerte"
                      ? "Uw offerteaanvraag is ontvangen"
                      : "Uw bericht is ontvangen"
                    : formData.intent === "offerte"
                      ? "Vraag vrijblijvend uw offerte aan"
                      : formData.intent === "vraag"
                        ? "Stel uw vraag"
                        : "Waarmee kan ik u helpen?"}
                </h2>

                <p className="text-sm leading-relaxed text-gray-600">
                  {status === "success"
                    ? "Dank u wel voor uw bericht. Hieronder leest u wat u kunt verwachten."
                    : formData.intent === "offerte"
                      ? "Vul uw gegevens in en vertel mij welke werkzaamheden u wilt laten uitvoeren. Ik neem persoonlijk contact met u op om uw offerteaanvraag te bespreken."
                      : formData.intent === "vraag"
                        ? "Vul uw gegevens in en stel uw vraag. Ik neem persoonlijk contact met u op om u verder te helpen."
                        : "Kies eerst waarvoor u contact opneemt. Daarna kunt u uw gegevens en toelichting invullen."}
                </p>
              </div>

              {status === "success" && (
                <div
                  ref={statusRef}
                  tabIndex={-1}
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                  className="scroll-mt-28 rounded-2xl border border-green-200 bg-gradient-to-br from-green-50 to-white p-6 outline-none sm:p-8"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 ring-8 ring-green-50">
                      <CheckCircle
                        className="h-9 w-9 text-green-600"
                        aria-hidden="true"
                      />
                    </div>

                    <span className="mt-6 text-xs font-bold tracking-[0.18em] text-green-700">
                      {formData.intent === "offerte"
                        ? "OFFERTEAANVRAAG SUCCESVOL ONTVANGEN"
                        : "BERICHT SUCCESVOL ONTVANGEN"}
                    </span>

                    <h3 className="mt-3 text-2xl font-bold text-[#1a3a52] sm:text-3xl">
                      {formData.intent === "offerte"
                        ? "Bedankt voor uw offerteaanvraag!"
                        : "Bedankt voor uw bericht!"}
                    </h3>

                    <p className="mt-4 max-w-md text-sm leading-7 text-gray-600 sm:text-base">
                      {statusMessage}
                    </p>
                  </div>

                  <div className="my-7 h-px bg-green-200/80" />

                  <div className="rounded-xl bg-white p-5 shadow-sm">
                    <h4 className="font-semibold text-[#1a3a52]">
                      Wat gebeurt er nu?
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-gray-600">
                      {formData.intent === "offerte"
                        ? "Ik bekijk uw gegevens en neem persoonlijk contact met u op om uw wensen en de werkzaamheden te bespreken."
                        : "Ik lees uw bericht zorgvuldig en neem persoonlijk contact met u op om uw vraag te beantwoorden."}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href="tel:+31634683019"
                      className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-[#1a3a52] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#294d68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0FA1CF] focus-visible:ring-offset-2"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      06-34683019
                    </a>

                    <a
                      href="mailto:info@dtgcleaning.nl"
                      className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-[#1a3a52] transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0FA1CF] focus-visible:ring-offset-2"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      E-mail
                    </a>
                  </div>

                  <div className="mt-6 text-center">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#1a3a52] underline decoration-[#0FA1CF]/50 underline-offset-4 transition-colors hover:text-[#0FA1CF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0FA1CF] focus-visible:ring-offset-4"
                    >
                      Nieuwe aanvraag versturen
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {status === "error" && (
                <div
                  ref={statusRef}
                  tabIndex={-1}
                  className="mb-6 flex scroll-mt-28 items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-5 outline-none"
                  role="alert"
                  aria-live="assertive"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />

                  <div>
                    <p className="font-semibold text-red-800">
                      {formData.intent === "offerte"
                        ? "Uw offerteaanvraag kon niet worden verzonden"
                        : "Uw bericht kon niet worden verzonden"}
                    </p>

                    <p className="mt-1 text-sm leading-relaxed text-red-700">
                      {statusMessage}
                    </p>
                  </div>
                </div>
              )}

              {status !== "success" && (
                <>
                  <div className="mb-6 rounded-lg bg-gray-50 px-4 py-3 text-xs leading-relaxed text-gray-600">
                    Velden met een{" "}
                    <span className="font-semibold text-red-600">*</span> zijn
                    verplicht. De overige velden zijn optioneel.
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    className="space-y-7"
                    aria-label={
                      formData.intent === "offerte"
                        ? "Offerte aanvragen bij D.T.G. Cleaning"
                        : "Contactformulier van D.T.G. Cleaning"
                    }
                  >
                    {/* Honeypot tegen eenvoudige spambots */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
                    >
                      <label htmlFor="website">Laat dit veld leeg</label>

                      <input
                        type="text"
                        id="website"
                        name="website"
                        value={formData.website}
                        onChange={handleChange}
                        autoComplete="off"
                        tabIndex={-1}
                      />
                    </div>

                    {/* Reden van contact */}
                    <fieldset className="space-y-4">
                      <legend className="text-base font-bold text-[#1a3a52]">
                        1. Waarmee kan ik u helpen?
                        <span className="ml-1 text-red-600" aria-hidden="true">*</span>
                        <span className="sr-only"> verplicht</span>
                      </legend>

                      <p className="text-sm leading-relaxed text-gray-600">
                        Kies wat het beste bij uw bericht past.
                      </p>

                      <label
                        htmlFor="intent-offerte"
                        className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                          formData.intent === "offerte"
                            ? "border-[#0FA1CF] bg-[#0FA1CF]/5 ring-1 ring-[#0FA1CF]/20"
                            : "border-gray-200 bg-white hover:border-[#1a3a52]/40"
                        }`}
                      >
                        <input
                          type="radio"
                          id="intent-offerte"
                          name="intent"
                          value="offerte"
                          checked={formData.intent === "offerte"}
                          onChange={handleIntentChange}
                          required
                          className="mt-1 h-4 w-4 accent-[#0FA1CF]"
                        />
                        <span>
                          <span className="block font-semibold text-[#1a3a52]">
                            Ik wil graag een vrijblijvende offerte ontvangen
                          </span>
                          <span className="mt-1 block text-sm leading-6 text-gray-500">
                            Vertel mij welke werkzaamheden u wilt laten uitvoeren.
                          </span>
                        </span>
                      </label>

                      <label
                        htmlFor="intent-vraag"
                        className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                          formData.intent === "vraag"
                            ? "border-[#0FA1CF] bg-[#0FA1CF]/5 ring-1 ring-[#0FA1CF]/20"
                            : "border-gray-200 bg-white hover:border-[#1a3a52]/40"
                        }`}
                      >
                        <input
                          type="radio"
                          id="intent-vraag"
                          name="intent"
                          value="vraag"
                          checked={formData.intent === "vraag"}
                          onChange={handleIntentChange}
                          required
                          className="mt-1 h-4 w-4 accent-[#0FA1CF]"
                        />
                        <span>
                          <span className="block font-semibold text-[#1a3a52]">
                            Ik heb een vraag of wil meer informatie
                          </span>
                          <span className="mt-1 block text-sm leading-6 text-gray-500">
                            Stel uw vraag of geef aan waarover u meer wilt weten.
                          </span>
                        </span>
                      </label>
                    </fieldset>

                    <div className="border-t border-gray-100" />

                    {/* Contactgegevens */}
                    <fieldset className="space-y-5">
                      <legend className="mb-4 text-base font-bold text-[#1a3a52]">
                        2. Uw contactgegevens
                      </legend>

                      <div>
                        <label
                          htmlFor="name"
                          className="mb-1.5 block text-sm font-medium text-gray-700"
                        >
                          Naam {requiredLabel}
                        </label>

                        <input
                          type="text"
                          id="name"
                          name="name"
                          autoComplete="name"
                          maxLength={120}
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className={inputClassName}
                          placeholder="Uw voor- en achternaam"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div>
                          <label
                            htmlFor="email"
                            className="mb-1.5 block text-sm font-medium text-gray-700"
                          >
                            E-mailadres {requiredLabel}
                          </label>

                          <input
                            type="email"
                            id="email"
                            name="email"
                            autoComplete="email"
                            maxLength={254}
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className={inputClassName}
                            placeholder="naam@voorbeeld.nl"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="phone"
                            className="mb-1.5 block text-sm font-medium text-gray-700"
                          >
                            Telefoonnummer {optionalLabel}
                          </label>

                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            autoComplete="tel"
                            maxLength={25}
                            value={formData.phone}
                            onChange={handleChange}
                            className={inputClassName}
                            placeholder="06-12345678"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="customerType"
                          className="mb-1.5 block text-sm font-medium text-gray-700"
                        >
                          Ik ben {requiredLabel}
                        </label>

                        <select
                          id="customerType"
                          name="customerType"
                          required
                          value={formData.customerType}
                          onChange={handleChange}
                          className={`${inputClassName} cursor-pointer`}
                        >
                          <option value="">Maak een keuze</option>
                          <option value="particulier">Particulier</option>
                          <option value="zakelijk">Zakelijk</option>
                        </select>
                      </div>

                      {formData.customerType === "zakelijk" && (
                        <div>
                          <label
                            htmlFor="company"
                            className="mb-1.5 block text-sm font-medium text-gray-700"
                          >
                            Bedrijfsnaam {optionalLabel}
                          </label>

                          <input
                            type="text"
                            id="company"
                            name="company"
                            autoComplete="organization"
                            maxLength={150}
                            value={formData.company}
                            onChange={handleChange}
                            className={inputClassName}
                            placeholder="Naam van uw bedrijf"
                          />
                        </div>
                      )}
                    </fieldset>

                    <div className="border-t border-gray-100" />

                    {/* Locatie */}
                    <fieldset className="space-y-5">
                      <legend className="mb-4 text-base font-bold text-[#1a3a52]">
                        3. Locatie van de werkzaamheden
                      </legend>

                      <p className="-mt-2 text-sm leading-relaxed text-gray-500">
                        Met de postcode en woonplaats kan ik beoordelen waar
                        de werkzaamheden plaatsvinden.
                      </p>

                      <div>
                        <label
                          htmlFor="street"
                          className="mb-1.5 block text-sm font-medium text-gray-700"
                        >
                          Straat en huisnummer {optionalLabel}
                        </label>

                        <input
                          type="text"
                          id="street"
                          name="street"
                          autoComplete="street-address"
                          maxLength={150}
                          value={formData.street}
                          onChange={handleChange}
                          className={inputClassName}
                          placeholder="Bijvoorbeeld Dorpsstraat 12"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="postalCode"
                            className="mb-1.5 block text-sm font-medium text-gray-700"
                          >
                            Postcode {requiredLabel}
                          </label>

                          <input
                            type="text"
                            id="postalCode"
                            name="postalCode"
                            autoComplete="postal-code"
                            autoCapitalize="characters"
                            maxLength={7}
                            required
                            value={formData.postalCode}
                            onChange={handleChange}
                            className={inputClassName}
                            placeholder="1234 AB"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="city"
                            className="mb-1.5 block text-sm font-medium text-gray-700"
                          >
                            Woonplaats {requiredLabel}
                          </label>

                          <input
                            type="text"
                            id="city"
                            name="city"
                            autoComplete="address-level2"
                            maxLength={100}
                            required
                            value={formData.city}
                            onChange={handleChange}
                            className={inputClassName}
                            placeholder="Bijvoorbeeld Putten"
                          />
                        </div>
                      </div>
                    </fieldset>

                    <div className="border-t border-gray-100" />

                    {/* Aanvraag */}
                    <fieldset className="space-y-5">
                      <legend className="mb-4 text-base font-bold text-[#1a3a52]">
                        4. Uw aanvraag
                      </legend>

                      <div>
                        <label
                          htmlFor="service"
                          className="mb-1.5 block text-sm font-medium text-gray-700"
                        >
                          Welke dienst heeft u nodig? {requiredLabel}
                        </label>

                        <select
                          id="service"
                          name="service"
                          required
                          value={formData.service}
                          onChange={handleChange}
                          className={`${inputClassName} cursor-pointer`}
                        >
                          <option value="">Selecteer een dienst</option>
                          <option value="glasbewassing">Glasbewassing</option>
                          <option value="gevelreiniging">Gevelreiniging</option>
                          <option value="zonnepanelen">
                            Zonnepanelen reinigen
                          </option>
                          <option value="dakgootonderhoud">
                            Dakgootonderhoud
                          </option>
                          <option value="overig">Overige werkzaamheden</option>
                        </select>

                        <p className="mt-1.5 text-xs leading-relaxed text-gray-500">
                          Wilt u meerdere werkzaamheden laten uitvoeren? Geef
                          dit dan aan in uw bericht.
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="referral"
                          className="mb-1.5 block text-sm font-medium text-gray-700"
                        >
                          Hoe heeft u D.T.G. Cleaning gevonden? {optionalLabel}
                        </label>

                        <select
                          id="referral"
                          name="referral"
                          value={formData.referral}
                          onChange={handleChange}
                          className={`${inputClassName} cursor-pointer`}
                        >
                          <option value="">Maak een keuze</option>
                          <option value="google">Via Google</option>
                          <option value="mond-tot-mond">
                            Via familie, vrienden of kennissen
                          </option>
                          <option value="buren">
                            Via buren of iemand uit de buurt
                          </option>
                          <option value="herhaalklant">
                            Ik ben al klant
                          </option>
                          <option value="overig">Anders</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="mb-1.5 block text-sm font-medium text-gray-700"
                        >
                          Toelichting {optionalLabel}
                        </label>

                        <textarea
                          id="message"
                          name="message"
                          rows={5}
                          maxLength={3000}
                          value={formData.message}
                          onChange={handleChange}
                          className={`${inputClassName} resize-y`}
                          placeholder="Heeft u aanvullende wensen of bijzonderheden? Dan kunt u die hier aangeven."
                        />

                        <p className="mt-1 text-right text-xs text-gray-500">
                          {formData.message.length}/3000 tekens
                        </p>
                      </div>
                    </fieldset>

                    <div className="flex items-start gap-2 rounded-lg bg-gray-50 p-4 text-xs leading-relaxed text-gray-600">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1a3a52]" />

                      <p>
                        Uw gegevens worden gebruikt om uw aanvraag te
                        behandelen en contact met u op te nemen. Lees hierover
                        meer in onze{" "}
                        <a
                          href="/privacy-verklaring.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#1a3a52] underline underline-offset-2 hover:text-[#0FA1CF]"
                        >
                          privacyverklaring
                        </a>
                        .
                      </p>
                    </div>

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1a3a52] px-6 py-4 font-semibold text-white transition-colors hover:bg-[#294d68] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" />
                          Aanvraag wordt verzonden...
                        </>
                      ) : (
                        "Vrijblijvend offerte aanvragen"
                      )}
                    </button>

                    <p className="text-center text-xs leading-relaxed text-gray-500">
                      Uw aanvraag is vrijblijvend. U zit nergens aan vast.
                    </p>
                  </form>
                </>
              )}

              {status !== "success" && (
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-6 text-sm">
                  <span className="text-gray-500">
                    Liever rechtstreeks contact?
                  </span>

                  <a
                    href="tel:+31634683019"
                    className="font-semibold text-[#1a3a52] hover:underline"
                  >
                    Bel 06-34683019
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Afsluitende CTA */}
      <section className="border-t border-gray-100 bg-white py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <div className="mb-4 flex justify-center">
            <MessageCircle className="h-11 w-11 text-[#1a3a52]/30" />
          </div>

          <h2 className="mb-3 text-2xl font-bold text-[#1a3a52]">
            Heeft u nog een vraag?
          </h2>

          <p className="leading-relaxed text-gray-600">
            Neem gerust contact met mij op. Ik bespreek graag met u wat
            mogelijk is.
          </p>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </div>
  );
}

function ContactPageWithSearchParams() {
  const searchParams = useSearchParams();
  const queryIntent = searchParams.get("intent");

  const initialIntent: ContactIntent =
    queryIntent === "offerte"
      ? "offerte"
      : queryIntent === "advies"
        ? "vraag"
        : "";

  return (
    <ContactPageContent
      key={initialIntent}
      initialIntent={initialIntent}
    />
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-screen bg-gray-50"
          aria-busy="true"
          aria-label="Contactpagina laden"
        />
      }
    >
      <ContactPageWithSearchParams />
    </Suspense>
  );
}
