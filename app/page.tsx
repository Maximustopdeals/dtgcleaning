import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  Droplets,
  Home,
  Leaf,
  MapPin,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";

import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BackToTop from "@/components/BackToTop";

export const metadata: Metadata = {
  title: "Glazenwasser Nijkerk | D.T.G. Cleaning",
  description:
    "Op zoek naar een glazenwasser in Nijkerk? D.T.G. Cleaning verzorgt professionele glasbewassing voor bedrijven en particulieren in Nijkerk, Putten en omgeving.",
  alternates: {
    canonical: "https://dtgcleaning.nl/",
  },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: "https://dtgcleaning.nl/",
    siteName: "D.T.G. Cleaning",
    title: "Glazenwasser Nijkerk | D.T.G. Cleaning",
    description:
      "Professionele glasbewassing voor bedrijven en particulieren in Nijkerk, Putten en omgeving.",
  },
};

const werkgebieden = [
  { naam: "Putten", slug: "putten" },
  { naam: "Nijkerk", slug: "nijkerk" },
  { naam: "Barneveld", slug: "barneveld" },
  { naam: "Ermelo", slug: "ermelo" },
  { naam: "Harderwijk", slug: "harderwijk" },
  { naam: "Voorthuizen", slug: "voorthuizen" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://dtgcleaning.nl/#organization",
  name: "D.T.G. Cleaning",
  url: "https://dtgcleaning.nl/",
  logo: "https://dtgcleaning.nl/images/logo-dtg-cleaning.webp",
  description:
    "D.T.G. Cleaning verzorgt professionele glasbewassing, gevelreiniging, zonnepanelenreiniging en dakgootreiniging voor bedrijven en particulieren.",
  areaServed: werkgebieden.map((plaats) => ({
    "@type": "City",
    name: plaats.naam,
  })),
  knowsAbout: [
    "Glasbewassing",
    "Gevelreiniging",
    "Zonnepanelen reinigen",
    "Dakgoot reinigen",
  ],
};

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#0FA1CF]">
        {eyebrow}
      </p>

      <h2
        className={`text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-[#0F2A57]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 max-w-2xl text-base leading-8 sm:text-lg ${
            light ? "text-white/75" : "text-[#526174]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="overflow-hidden bg-white">
        {/* HERO */}
        <section className="relative isolate min-h-[680px] overflow-hidden bg-[#0F2A57] sm:min-h-[740px]">
          <Image
            src="/images/hero-ramen.webp"
            alt="Professionele glasbewassing door D.T.G. Cleaning"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#081C3D]/95 via-[#0F2A57]/80 to-[#0F2A57]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081C3D]/40 to-transparent" />

          <div className="relative mx-auto flex min-h-[680px] max-w-7xl items-center px-5 py-24 sm:min-h-[740px] sm:px-8 lg:px-12">
            <div className="max-w-3xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
                <MapPin className="h-4 w-4 text-[#46C5E8]" />
                Werkzaam in Nijkerk en omgeving
              </div>

              <h1 className="text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Glazenwasser in Nijkerk en omgeving.
                <span className="mt-3 block text-[#46C5E8]">
                  Glashelder vakwerk.
                </span>
                <span className="mt-1 block text-white">
                  Elke keer weer.
                </span>
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-white/85 sm:text-xl">
                Professionele glasbewassing voor bedrijven en particulieren
                in Nijkerk en omgeving. Persoonlijke service en aandacht voor
                een verzorgd resultaat.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/contact/?intent=offerte"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#0FA1CF] px-8 py-4 font-bold text-white shadow-lg shadow-black/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#078BB5]"
                >
                  Vraag een offerte aan
                  <ArrowRight className="h-5 w-5" />
                </Link>

                <Link
                  href="/schoonmaakdiensten"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/35 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20"
                >
                  Bekijk mijn diensten
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm font-medium text-white/85">
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#46C5E8]" />
                  Persoonlijk contact
                </span>

                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#46C5E8]" />
                  Heldere afspraken
                </span>

                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#46C5E8]" />
                  Voor zakelijk en particulier
                </span>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#0FA1CF] via-[#46C5E8] to-transparent" />
        </section>

        {/* ZAKELIJKE GLASBEWASSING */}
        <section className="bg-[#F5F7FA] px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Voor ondernemers en organisaties"
                title="Een verzorgde uitstraling begint bij schone ramen."
                description="Schone ramen dragen bij aan de uitstraling van uw bedrijfspand. D.T.G. Cleaning verzorgt professionele glasbewassing voor onder andere kantoren, winkels en andere bedrijfspanden in Nijkerk en omgeving."
              />

              <p className="mt-5 leading-8 text-[#526174]">
                U heeft rechtstreeks contact met mij. Samen bespreken we
                wat uw pand nodig heeft en welke afspraken daarbij passen.
                Zo weet u vooraf waar u aan toe bent.
              </p>

              <ul className="mt-8 space-y-4">
                {[
                  "Glasbewassing voor bedrijfspanden",
                  "Afspraken afgestemd op uw wensen",
                  "Mogelijkheid tot periodiek onderhoud",
                  "Persoonlijk contact en duidelijke communicatie",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[#263445]"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E0F5FB]">
                      <Check className="h-4 w-4 text-[#078BB5]" />
                    </span>
                    <span className="leading-7">{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className="mt-9 inline-flex items-center gap-3 font-bold text-[#0F2A57] transition-colors hover:text-[#0FA1CF]"
              >
                Bespreek de mogelijkheden
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            <div className="relative">
              <div className="absolute -bottom-5 -left-5 h-2/3 w-2/3 rounded-3xl bg-[#0FA1CF]/10" />

              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl shadow-[#0F2A57]/15">
                <Image
                  src="/images/bedrijfspand-dtg-cleaning.webp"
                  alt="Bedrijfspand waarvoor D.T.G. Cleaning de glasbewassing verzorgt"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-7 right-5 rounded-2xl border border-[#E8EDF2] bg-white p-5 shadow-xl sm:right-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E6F7FC]">
                    <Building2 className="h-6 w-6 text-[#078BB5]" />
                  </div>

                  <div>
                    <p className="font-bold text-[#0F2A57]">
                      Zakelijke glasbewassing
                    </p>
                    <p className="mt-1 text-sm text-[#667487]">
                      Aandacht voor uw bedrijfspand
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PARTICULIERE GLASBEWASSING */}
        <section className="px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div className="relative order-2 lg:order-1">
              <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F2A57] to-[#174875] p-10 shadow-xl shadow-[#0F2A57]/10 sm:min-h-[400px]">
                <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10" />
                <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full border border-white/10" />
                <div className="absolute right-10 top-10 h-20 w-20 rounded-full bg-[#0FA1CF]/15 blur-2xl" />

                <div className="relative z-10 flex max-w-sm flex-col items-center text-center">
                  <div className="mb-7 flex h-24 w-24 items-center justify-center rounded-3xl bg-white/10 ring-1 ring-white/20">
                    <Home className="h-12 w-12 text-[#55C8E8]" />
                  </div>

                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8BDCF1]">
                    Particuliere glasbewassing
                  </p>

                  <h3 className="mt-4 text-2xl font-bold leading-snug text-white sm:text-3xl">
                    Een verzorgde woning begint bij schone ramen.
                  </h3>

                  <p className="mt-4 leading-7 text-white/75">
                    Persoonlijke aandacht en een aanpak die aansluit op uw
                    woning en uw wensen.
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-5 -right-5 h-24 w-24 rounded-full border-[10px] border-[#0FA1CF]/15" />
            </div>

            <div className="order-1 lg:order-2">
              <SectionHeading
                eyebrow="Voor particulieren"
                title="Ook uw woning verdient professionele glasbewassing."
                description="Goed onderhouden ramen geven uw woning een verzorgde uitstraling. Ik verzorg de glasbewassing bij particuliere woningen in Nijkerk, Putten en omliggende plaatsen."
              />

              <p className="mt-5 leading-8 text-[#526174]">
                Iedere woning en iedere situatie is anders. Daarom bespreek
                ik graag uw wensen en kijk ik samen met u naar een passende
                aanpak.
              </p>

              <div className="mt-8 rounded-2xl border border-[#E8EDF2] bg-[#F5F7FA] p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white">
                    <Check className="h-6 w-6 text-[#078BB5]" />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#0F2A57]">
                      Een afspraak op basis van uw wensen
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-[#526174]">
                      U bepaalt zelf hoe vaak u uw ramen wilt laten reinigen.
                      Wilt u advies? Dan bespreek ik graag de mogelijkheden
                      met u.
                    </p>
                  </div>
                </div>
              </div>

              <Link
                href="/contact/?intent=offerte"
                className="mt-8 inline-flex items-center gap-3 font-bold text-[#0F2A57] transition-colors hover:text-[#0FA1CF]"
              >
                Vraag vrijblijvend een offerte aan
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* DIENSTEN */}
        <section className="bg-[#F5F7FA] px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <SectionHeading
                eyebrow="Mijn diensten"
                title="Professionele reiniging voor uw pand en woning."
                description="Naast glasbewassing verzorg ik verschillende reinigingswerkzaamheden. U kunt bij mij terecht voor een passende aanpak, afgestemd op uw situatie."
              />

              <Link
                href="/schoonmaakdiensten"
                className="inline-flex shrink-0 items-center gap-3 font-bold text-[#0F2A57] transition-colors hover:text-[#0FA1CF]"
              >
                Alle diensten bekijken
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <Link
                href="/schoonmaakdiensten"
                className="group rounded-2xl border border-[#E8EDF2] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0FA1CF]/40 hover:shadow-xl"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E6F7FC] transition-colors group-hover:bg-[#0FA1CF]">
                  <Droplets className="h-7 w-7 text-[#078BB5] transition-colors group-hover:text-white" />
                </div>

                <h3 className="text-xl font-bold text-[#0F2A57]">
                  Glasbewassing
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#667487]">
                  Professionele reiniging van ramen en glasoppervlakken voor
                  een verzorgde uitstraling.
                </p>

                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#078BB5]">
                  Meer informatie
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>

              <Link
                href="/schoonmaakdiensten"
                className="group rounded-2xl border border-[#E8EDF2] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0FA1CF]/40 hover:shadow-xl"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E6F7FC] transition-colors group-hover:bg-[#0FA1CF]">
                  <Sparkles className="h-7 w-7 text-[#078BB5] transition-colors group-hover:text-white" />
                </div>

                <h3 className="text-xl font-bold text-[#0F2A57]">
                  Gevelreiniging
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#667487]">
                  Reiniging van gevels om uw pand een verzorgde uitstraling
                  te geven.
                </p>

                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#078BB5]">
                  Meer informatie
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>

              <Link
                href="/schoonmaakdiensten"
                className="group rounded-2xl border border-[#E8EDF2] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0FA1CF]/40 hover:shadow-xl"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E6F7FC] transition-colors group-hover:bg-[#0FA1CF]">
                  <Sun className="h-7 w-7 text-[#078BB5] transition-colors group-hover:text-white" />
                </div>

                <h3 className="text-xl font-bold text-[#0F2A57]">
                  Zonnepanelen reinigen
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#667487]">
                  Aandacht voor het onderhoud en de reiniging van uw
                  zonnepanelen.
                </p>

                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#078BB5]">
                  Meer informatie
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>

              <Link
                href="/schoonmaakdiensten"
                className="group rounded-2xl border border-[#E8EDF2] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0FA1CF]/40 hover:shadow-xl"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E6F7FC] transition-colors group-hover:bg-[#0FA1CF]">
                  <Leaf className="h-7 w-7 text-[#078BB5] transition-colors group-hover:text-white" />
                </div>

                <h3 className="text-xl font-bold text-[#0F2A57]">
                  Dakgoot reinigen
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#667487]">
                  Verwijderen van vuil en bladeren uit dakgoten voor passend
                  onderhoud.
                </p>

                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#078BB5]">
                  Meer informatie
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* OVER D.T.G. */}
        <section className="px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-4 rounded-3xl bg-[#E6F7FC]" />

              <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F2A57] to-[#174875] p-8 shadow-xl">
                <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10" />
                <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full border border-white/10" />

                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white/10 ring-1 ring-white/20">
                    <Building2 className="h-12 w-12 text-[#55C8E8]" />
                  </div>

                  <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-[#8BDCF1]">
                    D.T.G. Cleaning
                  </p>

                  <h3 className="mt-4 text-3xl font-bold text-white">
                    Glashelder vakwerk.
                  </h3>

                  <p className="mt-3 text-lg text-white/75">
                    Elke keer weer.
                  </p>

                  <div className="mt-8 h-1 w-16 rounded-full bg-[#0FA1CF]" />
                </div>
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow="Persoonlijk en betrokken"
                title="U heeft rechtstreeks contact met mij."
                description="Ik ben Dominique en met D.T.G. Cleaning verzorg ik glasbewassing en aanvullende reinigingswerkzaamheden in Putten, Nijkerk en omgeving."
              />

              <p className="mt-6 leading-8 text-[#526174]">
                Ik vind het belangrijk dat u weet wie er bij u aan het werk
                is. Daarom houd ik de lijnen kort en maak ik duidelijke
                afspraken. Of het nu gaat om een bedrijfspand of een
                particuliere woning, ik kijk naar wat uw situatie vraagt.
              </p>

              <div className="mt-9 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E8EDF2] p-5">
                  <ShieldCheck className="h-7 w-7 text-[#0FA1CF]" />

                  <h3 className="mt-4 font-bold text-[#0F2A57]">
                    Duidelijke afspraken
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-[#667487]">
                    Vooraf bespreken we uw wensen en de werkzaamheden.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E8EDF2] p-5">
                  <Building2 className="h-7 w-7 text-[#0FA1CF]" />

                  <h3 className="mt-4 font-bold text-[#0F2A57]">
                    Zakelijk en particulier
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-[#667487]">
                    Reinigingswerkzaamheden voor verschillende soorten panden.
                  </p>
                </div>
              </div>

              <Link
                href="/over-mij"
                className="mt-9 inline-flex items-center gap-3 font-bold text-[#0F2A57] transition-colors hover:text-[#0FA1CF]"
              >
                Meer over mij
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* PROJECT */}
        <section className="bg-[#0F2A57] px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Werk in de praktijk"
                title="Een verzorgde werkomgeving maakt verschil."
                description="Bij D.T.G. Cleaning draait het om aandacht voor het werk en een resultaat waar u met een goed gevoel op terugkijkt."
                light
              />

              <p className="mt-6 leading-8 text-white/75">
                Bekijk een impressie van werkzaamheden bij een bedrijfspand.
                Heeft u een vergelijkbare opdracht? Ik bespreek graag met u
                wat ik voor uw pand kan betekenen.
              </p>

              <Link
                href="/contact"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#0FA1CF] px-7 py-4 font-bold text-white transition-colors hover:bg-[#078BB5]"
              >
                Bespreek uw opdracht
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="/images/project-dtg-cleaning-pand.png"
                alt="Werkzaamheden van D.T.G. Cleaning bij een bedrijfspand"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* WERKGEBIED */}
        <section className="px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
              <div>
                <SectionHeading
                  eyebrow="Werkgebied"
                  title="Glazenwasser in Nijkerk, Putten en omgeving."
                  description="D.T.G. Cleaning is werkzaam vanuit Putten en verzorgt glasbewassing en reinigingswerkzaamheden in verschillende plaatsen in de regio."
                />

                <p className="mt-5 leading-8 text-[#526174]">
                  Woont of onderneemt u in een van deze plaatsen? Neem gerust
                  contact op om de mogelijkheden voor uw woning of bedrijfspand
                  te bespreken.
                </p>

                <Link
                  href="/werkgebied"
                  className="mt-8 inline-flex items-center gap-3 font-bold text-[#0F2A57] transition-colors hover:text-[#0FA1CF]"
                >
                  Bekijk het volledige werkgebied
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {werkgebieden.map((plaats) => (
                  <Link
                    key={plaats.slug}
                    href={`/werkgebied/${plaats.slug}`}
                    className="group flex min-h-24 items-center justify-between gap-3 rounded-2xl border border-[#E8EDF2] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#0FA1CF]/40 hover:shadow-lg"
                  >
                    <div>
                      <MapPin className="mb-3 h-5 w-5 text-[#0FA1CF]" />

                      <span className="font-bold text-[#0F2A57]">
                        {plaats.naam}
                      </span>
                    </div>

                    <ArrowRight className="h-4 w-4 text-[#9AA7B5] transition-all group-hover:translate-x-1 group-hover:text-[#0FA1CF]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-[#F5F7FA] px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Veelgestelde vragen"
                title="Goed om vooraf te weten."
                description="Heeft u vragen over glasbewassing of de mogelijkheden? Hieronder vindt u alvast antwoorden op een aantal veelgestelde vragen."
              />

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 font-bold text-[#0F2A57] transition-colors hover:text-[#0FA1CF]"
              >
                Stel uw vraag
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            <div className="space-y-4">
              <details className="group rounded-2xl border border-[#E3E9EF] bg-white p-6 open:shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#0F2A57] [&::-webkit-details-marker]:hidden">
                  Voor wie verzorgt D.T.G. Cleaning glasbewassing?

                  <span className="text-2xl font-light text-[#0FA1CF] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 leading-8 text-[#526174]">
                  Ik verzorg glasbewassing voor zowel zakelijke als
                  particuliere klanten. Denk aan bedrijfspanden, kantoren,
                  winkels en particuliere woningen in Nijkerk, Putten en
                  omgeving.
                </p>
              </details>

              <details className="group rounded-2xl border border-[#E3E9EF] bg-white p-6 open:shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#0F2A57] [&::-webkit-details-marker]:hidden">
                  Hoe vaak kan ik mijn ramen laten reinigen?

                  <span className="text-2xl font-light text-[#0FA1CF] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 leading-8 text-[#526174]">
                  Dat bepaalt u zelf. Of het nu gaat om uw woning of
                  bedrijfspand, u kiest hoe vaak u de ramen wilt laten
                  reinigen. Wilt u advies over een passend onderhoudsschema?
                  Dan bespreek ik graag samen met u de mogelijkheden. Zo
                  stemmen we de frequentie af op uw wensen, de situatie en
                  uw budget.
                </p>
              </details>

              <details className="group rounded-2xl border border-[#E3E9EF] bg-white p-6 open:shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#0F2A57] [&::-webkit-details-marker]:hidden">
                  In welke plaatsen is D.T.G. Cleaning werkzaam?

                  <span className="text-2xl font-light text-[#0FA1CF] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 leading-8 text-[#526174]">
                  Ik ben werkzaam vanuit Putten en kom onder andere in
                  Nijkerk, Barneveld, Ermelo, Harderwijk en Voorthuizen.
                  Neem gerust contact op als u wilt weten of uw locatie
                  binnen het werkgebied valt.
                </p>
              </details>

              <details className="group rounded-2xl border border-[#E3E9EF] bg-white p-6 open:shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#0F2A57] [&::-webkit-details-marker]:hidden">
                  Kan ik een vrijblijvende offerte aanvragen?

                  <span className="text-2xl font-light text-[#0FA1CF] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 leading-8 text-[#526174]">
                  Zeker. Via de contactpagina kunt u uw wensen en
                  werkzaamheden doorgeven. Ik neem vervolgens persoonlijk
                  contact met u op om de mogelijkheden te bespreken.
                </p>
              </details>

              <details className="group rounded-2xl border border-[#E3E9EF] bg-white p-6 open:shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#0F2A57] [&::-webkit-details-marker]:hidden">
                  Welke werkzaamheden kan ik laten uitvoeren?

                  <span className="text-2xl font-light text-[#0FA1CF] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 leading-8 text-[#526174]">
                  Naast glasbewassing verzorg ik gevelreiniging,
                  zonnepanelenreiniging en dakgootreiniging. Op de pagina
                  met schoonmaakdiensten leest u meer over de mogelijkheden.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* SLOT CTA */}
        <section className="relative overflow-hidden bg-[#0F2A57] px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
          <div className="absolute -right-32 -top-40 h-96 w-96 rounded-full border-[50px] border-white/[0.04]" />
          <div className="absolute -bottom-48 -left-24 h-96 w-96 rounded-full border-[50px] border-[#0FA1CF]/10" />

          <div className="relative mx-auto max-w-4xl text-center">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-[#46C5E8]">
              D.T.G. Cleaning
            </p>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Op zoek naar een glazenwasser in Nijkerk of omgeving?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/75">
              Vertel mij wat u nodig heeft. Ik bespreek graag persoonlijk
              met u de mogelijkheden voor uw woning of bedrijfspand.
            </p>

            <Link
              href="/contact/?intent=offerte"
              className="mt-10 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#0FA1CF] px-9 py-4 font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#078BB5]"
            >
              Vraag een offerte aan
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </section>
      </main>

      {/* Ruimte tussen de laatste CTA en de footer */}
      <div className="h-12 lg:h-20" aria-hidden="true" />

      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
