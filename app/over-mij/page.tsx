import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  Droplets,
  HandHeart,
  Home,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";

import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BackToTop from "@/components/BackToTop";

export const metadata: Metadata = {
  title: "Over Dominique | D.T.G. Cleaning",
  description:
    "Maak kennis met Dominique, eigenaar van D.T.G. Cleaning. Persoonlijke glasbewassing en schoonmaakdiensten vanuit Putten, in Nijkerk en omgeving.",
  alternates: {
    canonical: "https://dtgcleaning.nl/over-mij/",
  },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: "https://dtgcleaning.nl/over-mij/",
    siteName: "D.T.G. Cleaning",
    title: "Over Dominique | D.T.G. Cleaning",
    description:
      "Leer Dominique kennen. Ontdek de persoonlijke werkwijze van D.T.G. Cleaning voor glasbewassing en andere schoonmaakdiensten.",
    images: [
      {
        url: "https://dtgcleaning.nl/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Dominique van D.T.G. Cleaning",
      },
    ],
  },
};

const values = [
  {
    icon: HandHeart,
    title: "Persoonlijke aandacht",
    description:
      "U heeft rechtstreeks contact met mij. Ik luister naar uw wensen en bespreek graag welke werkzaamheden bij uw situatie passen.",
  },
  {
    icon: Sparkles,
    title: "Zorgvuldig werken",
    description:
      "Ik besteed aandacht aan de uitvoering van iedere opdracht. Daarbij kijk ik naar het pand, de werkzaamheden en het gewenste resultaat.",
  },
  {
    icon: MessageCircle,
    title: "Duidelijke afspraken",
    description:
      "Vooraf bespreken we uw wensen en de werkzaamheden. Zo weet u wat u kunt verwachten en waar u aan toe bent.",
  },
];

const services = [
  {
    icon: Droplets,
    title: "Glasbewassing",
    description:
      "Voor schone ramen bij woningen, bedrijfspanden, kantoren en winkels.",
  },
  {
    icon: Building2,
    title: "Gevelreiniging",
    description:
      "Reiniging van gevels, afgestemd op het materiaal en de vervuiling.",
  },
  {
    icon: Sparkles,
    title: "Zonnepanelenreiniging",
    description:
      "Aandacht voor de reiniging en het onderhoud van uw zonnepanelen.",
  },
  {
    icon: Home,
    title: "Dakgootreiniging",
    description:
      "Het verwijderen van bladeren en ander opgehoopt vuil uit dakgoten.",
  },
];

export default function OverMijPage() {
  return (
    <>
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-[#0F2A57] px-5 pb-20 pt-32 sm:px-8 sm:pb-24 lg:px-12 lg:pb-28 lg:pt-40">
          <div
            className="absolute -right-32 -top-40 h-96 w-96 rounded-full border-[50px] border-white/[0.04]"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-48 -left-24 h-96 w-96 rounded-full border-[50px] border-[#0FA1CF]/10"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-5xl text-center text-white">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm font-semibold tracking-wide text-[#75D8F2]">
              <span className="h-2 w-2 rounded-full bg-[#0FA1CF]" />
              OVER D.T.G. CLEANING
            </span>

            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Maak kennis met{" "}
              <span className="text-[#46C5E8]">Dominique.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-white/80 sm:text-xl">
              Het gezicht achter D.T.G. Cleaning. Persoonlijke aandacht,
              duidelijke afspraken en zorgvuldig uitgevoerde
              schoonmaakwerkzaamheden.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#0FA1CF] px-8 py-4 font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#078BB5]"
              >
                Neem contact op
                <ArrowRight className="h-5 w-5" />
              </Link>

              <Link
                href="/schoonmaakdiensten"
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/30 px-8 py-4 font-semibold text-white transition-colors hover:bg-white/10"
              >
                Bekijk mijn diensten
              </Link>
            </div>
          </div>
        </section>

        {/* PERSOONLIJKE INTRODUCTIE */}
        <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -bottom-5 -right-5 h-2/3 w-2/3 rounded-3xl bg-[#0FA1CF]/10" />

              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#F5F7FA] shadow-xl">
                <Image
                  src="/images/dominique-dtg-cleaning.webp"
                  alt="Dominique, eigenaar van D.T.G. Cleaning"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-7 left-5 right-5 rounded-2xl border border-[#E6ECF2] bg-white p-5 shadow-xl sm:left-8 sm:right-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F2A57]">
                    <HandHeart className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-[#0F2A57]">
                      Persoonlijk contact
                    </p>
                    <p className="text-sm text-[#526174]">
                      Rechtstreeks met Dominique
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 lg:pt-0">
              <span className="mb-5 inline-flex rounded-full bg-[#0FA1CF]/10 px-4 py-2 text-sm font-bold tracking-wide text-[#078BB5]">
                EVEN VOORSTELLEN
              </span>

              <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#0F2A57] sm:text-4xl lg:text-5xl">
                Ik ben Dominique, het gezicht achter D.T.G. Cleaning.
              </h2>

              <div className="mt-7 space-y-5 text-base leading-8 text-[#526174] sm:text-lg">
                <p>
                  Met D.T.G. Cleaning help ik particulieren en bedrijven
                  met glasbewassing en verschillende andere
                  schoonmaakwerkzaamheden.
                </p>

                <p>
                  Ik vind het belangrijk dat u weet met wie u zaken doet.
                  Daarom heeft u rechtstreeks contact met mij. Ik luister
                  naar uw wensen, denk met u mee en bespreek vooraf wat er
                  nodig is.
                </p>

                <p>
                  Mijn werkzaamheden voer ik uit in Putten, Nijkerk en
                  omgeving. Of het nu gaat om de ramen van uw woning of
                  het onderhoud van een bedrijfspand: ik kijk samen met u
                  naar een passende aanpak.
                </p>
              </div>

              <div className="mt-8 rounded-2xl border border-[#DCEAF1] bg-[#F5F9FC] p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F2A57]">
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0F2A57]">
                      Werkzaam vanuit Putten
                    </h3>
                    <p className="mt-1 leading-7 text-[#526174]">
                      Ik help klanten in Putten, Nijkerk en omliggende
                      plaatsen. Neem gerust contact op om de mogelijkheden
                      voor uw locatie te bespreken.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#0F2A57] px-8 py-4 font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#173D70]"
                >
                  Bespreek uw wensen
                  <ArrowRight className="h-5 w-5" />
                </Link>

                <a
                  href="tel:+31634683019"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-[#D7E0E9] px-7 py-4 font-semibold text-[#0F2A57] transition-colors hover:border-[#0FA1CF] hover:bg-[#F5F9FC]"
                >
                  <Phone className="h-5 w-5" />
                  06-34683019
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* MIJN WERKWIJZE */}
        <section className="bg-[#F5F7FA] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <span className="mb-5 inline-flex rounded-full bg-[#0FA1CF]/10 px-4 py-2 text-sm font-bold tracking-wide text-[#078BB5]">
                MIJN WERKWIJZE
              </span>

              <h2 className="text-3xl font-bold tracking-tight text-[#0F2A57] sm:text-4xl lg:text-5xl">
                Goed werk begint met aandacht.
              </h2>

              <p className="mt-5 text-lg leading-8 text-[#526174]">
                Iedere woning en ieder bedrijfspand is anders. Daarom
                vind ik het belangrijk om eerst goed te luisteren en
                vervolgens de werkzaamheden af te stemmen op uw situatie.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {values.map((value) => {
                const Icon = value.icon;

                return (
                  <article
                    key={value.title}
                    className="rounded-3xl border border-[#E5EAF0] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg lg:p-9"
                  >
                    <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F2A57]">
                      <Icon className="h-7 w-7 text-white" />
                    </div>

                    <h3 className="text-xl font-bold text-[#0F2A57]">
                      {value.title}
                    </h3>

                    <p className="mt-4 leading-7 text-[#526174]">
                      {value.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* DIENSTEN */}
        <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-end gap-8 lg:grid-cols-2">
              <div>
                <span className="mb-5 inline-flex rounded-full bg-[#0FA1CF]/10 px-4 py-2 text-sm font-bold tracking-wide text-[#078BB5]">
                  WAT IK DOE
                </span>

                <h2 className="text-3xl font-bold tracking-tight text-[#0F2A57] sm:text-4xl lg:text-5xl">
                  Eén aanspreekpunt voor verschillende diensten.
                </h2>
              </div>

              <p className="text-lg leading-8 text-[#526174]">
                Naast glasbewassing kunt u bij D.T.G. Cleaning terecht
                voor verschillende aanvullende schoonmaakwerkzaamheden.
                Bekijk wat ik voor uw woning of bedrijfspand kan betekenen.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <Link
                    key={service.title}
                    href="/schoonmaakdiensten"
                    className="group rounded-3xl border border-[#E5EAF0] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0FA1CF]/40 hover:shadow-xl"
                  >
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F2A57] transition-colors group-hover:bg-[#0FA1CF]">
                      <Icon className="h-7 w-7 text-white" />
                    </div>

                    <h3 className="text-lg font-bold text-[#0F2A57]">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#526174]">
                      {service.description}
                    </p>

                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#078BB5]">
                      Bekijk de diensten
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/schoonmaakdiensten"
                className="inline-flex items-center gap-3 font-bold text-[#0F2A57] transition-colors hover:text-[#078BB5]"
              >
                Bekijk alle schoonmaakdiensten
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* PERSOONLIJKE AFSPRAKEN */}
        <section className="bg-[#F5F7FA] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-5 inline-flex rounded-full bg-[#0FA1CF]/10 px-4 py-2 text-sm font-bold tracking-wide text-[#078BB5]">
                AFGESTEMD OP UW WENSEN
              </span>

              <h2 className="text-3xl font-bold tracking-tight text-[#0F2A57] sm:text-4xl">
                U bepaalt wat bij u past.
              </h2>

              <p className="mt-6 text-lg leading-8 text-[#526174]">
                Iedere klant heeft eigen wensen. Daarom bepaalt u zelf
                hoe vaak u uw ramen of andere onderdelen wilt laten
                reinigen. Heeft u behoefte aan advies? Dan bespreek ik
                graag samen met u de mogelijkheden.
              </p>

              <p className="mt-5 leading-8 text-[#526174]">
                We kijken naar de werkzaamheden, de situatie en uw
                budget. Zo maken we duidelijke afspraken die aansluiten
                op wat u nodig heeft.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 font-bold text-[#0F2A57] transition-colors hover:text-[#078BB5]"
              >
                Bespreek uw wensen
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            <div className="relative overflow-hidden rounded-3xl bg-[#0F2A57] p-8 text-white shadow-xl sm:p-10 lg:p-12">
              <div
                className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/[0.05]"
                aria-hidden="true"
              />

              <div className="relative">
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0FA1CF]">
                  <Check className="h-7 w-7 text-white" />
                </div>

                <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#75D8F2]">
                  D.T.G. Cleaning
                </p>

                <h3 className="mt-4 text-2xl font-bold leading-tight sm:text-3xl">
                  Persoonlijk contact. Duidelijke afspraken.
                </h3>

                <p className="mt-5 leading-8 text-white/75">
                  U bespreekt uw wensen rechtstreeks met mij. Ik denk
                  met u mee en geef duidelijk aan wat de mogelijkheden
                  zijn.
                </p>

                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 shrink-0 text-[#46C5E8]" />
                    <span className="text-white/90">
                      Rechtstreeks contact met Dominique
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 shrink-0 text-[#46C5E8]" />
                    <span className="text-white/90">
                      Werkzaam vanuit Putten
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 shrink-0 text-[#46C5E8]" />
                    <span className="text-white/90">
                      Werkzaam voor particulieren en bedrijven
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AFSLUITENDE CTA */}
        <section className="relative overflow-hidden bg-[#0F2A57] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div
            className="absolute -right-32 -top-40 h-96 w-96 rounded-full border-[50px] border-white/[0.04]"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-48 -left-24 h-96 w-96 rounded-full border-[50px] border-[#0FA1CF]/10"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#46C5E8]">
              D.T.G. CLEANING
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Zullen we kennismaken?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/75">
              Heeft u vragen of wilt u weten wat ik voor uw woning of
              bedrijfspand kan betekenen? Neem gerust contact met mij op.
              Ik bespreek graag de mogelijkheden met u.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#0FA1CF] px-9 py-4 font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#078BB5]"
              >
                Neem contact op
                <ArrowRight className="h-5 w-5" />
              </Link>

              <a
                href="tel:+31634683019"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/30 px-8 py-4 font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Phone className="h-5 w-5" />
                06-34683019
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Ruimte tussen de CTA en footer */}
      <div className="h-12 lg:h-20" aria-hidden="true" />

      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
