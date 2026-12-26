import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  Check,
  Droplets,
  Home,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  UserRound,
} from "lucide-react";

import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BackToTop from "@/components/BackToTop";
import FAQSection from "./FAQSection";

export const metadata: Metadata = {
  title: "Glazenwasser Putten en omgeving | D.T.G. Cleaning",
  description:
    "Een glazenwasser in Putten, Nijkerk, Ermelo of omgeving gezocht? D.T.G. Cleaning verzorgt glasbewassing voor woningen en bedrijven in zes plaatsen.",
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
  },
  alternates: {
    canonical: "https://dtgcleaning.nl/werkgebied/",
  },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: "https://dtgcleaning.nl/werkgebied/",
    siteName: "D.T.G. Cleaning",
    title: "Glazenwasser Putten en omgeving | D.T.G. Cleaning",
    description:
      "D.T.G. Cleaning verzorgt glasbewassing en aanvullende reinigingsdiensten in Putten, Nijkerk, Barneveld, Ermelo, Harderwijk en Voorthuizen.",
  },
};

const steden = [
  {
    name: "Putten",
    description:
      "Vanuit Putten verzorg ik glasbewassing voor particuliere woningen en bedrijfspanden. Ook voor gevelreiniging, zonnepanelen en dakgoten kunt u contact opnemen.",
  },
  {
    name: "Nijkerk",
    description:
      "Zoekt u een glazenwasser in Nijkerk? Ik verzorg glasbewassing voor woningen en zakelijke locaties. De werkzaamheden en gewenste frequentie bespreken we vooraf.",
  },
  {
    name: "Barneveld",
    description:
      "Ook in Barneveld kunt u terecht voor professionele glasbewassing. Daarnaast bespreek ik graag de mogelijkheden voor aanvullende reinigingswerkzaamheden aan uw pand.",
  },
  {
    name: "Ermelo",
    description:
      "Voor glasbewassing in Ermelo kunt u contact opnemen met D.T.G. Cleaning. Ik werk voor particuliere en zakelijke klanten en stem de werkzaamheden af op uw pand.",
  },
  {
    name: "Harderwijk",
    description:
      "In Harderwijk verzorg ik glasbewassing voor woningen en bedrijfspanden. Ook aanvullende reinigingsdiensten zijn in overleg mogelijk.",
  },
  {
    name: "Voorthuizen",
    description:
      "Ook in Voorthuizen kunt u bij mij terecht voor glasbewassing. Neem gerust contact op om uw wensen en de mogelijkheden voor uw woning of bedrijfspand te bespreken.",
  },
];

const diensten = [
  {
    title: "Glasbewassing",
    description:
      "Schone ramen dragen bij aan een verzorgde uitstraling van uw woning of bedrijfspand. Ik verzorg de glasbewassing met aandacht voor uw pand.",
    icon: Droplets,
  },
  {
    title: "Gevelreiniging",
    description:
      "Een schone gevel geeft uw pand een verzorgde uitstraling. Ik bespreek graag welke reinigingsaanpak bij uw gevel past.",
    icon: Building2,
  },
  {
    title: "Zonnepanelen reinigen",
    description:
      "Vervuiling kan zich ophopen op zonnepanelen. Met een passende reiniging help ik uw installatie schoon te houden.",
    icon: Sparkles,
  },
  {
    title: "Dakgoot reinigen",
    description:
      "Bladeren en ander vuil kunnen de afvoer van regenwater belemmeren. Ik kan uw dakgoten reinigen en vrijmaken van opgehoopt vuil.",
    icon: Leaf,
  },
];

export default function WerkgebiedPage() {
  return (
    <>
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#0F2A57] pt-32 pb-20 text-white sm:pt-36 sm:pb-24">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(15,161,207,0.22),_transparent_55%)]"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/90">
                <MapPin className="h-4 w-4 text-[#55C5E8]" />
                Werkzaam vanuit Putten
              </span>

              <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Glazenwasser in Putten en omgeving.
                <span className="mt-2 block text-[#55C5E8]">
                  Persoonlijk en professioneel.
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-8 text-white/80 sm:text-xl">
                Professionele glasbewassing voor bedrijven en particulieren
                in Putten, Nijkerk, Barneveld, Ermelo, Harderwijk en
                Voorthuizen. Met persoonlijk contact en aandacht voor uw
                pand.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact/?intent=offerte"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0FA1CF] px-7 py-4 font-semibold text-white transition-colors hover:bg-[#0c8db6]"
                >
                  Vraag een offerte aan
                  <ArrowRight className="h-5 w-5" />
                </Link>

                <a
                  href="tel:0634683019"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Phone className="h-5 w-5" />
                  06-34683019
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/75">
                <span className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#55C5E8]" />
                  Rechtstreeks contact
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#55C5E8]" />
                  Eén vast aanspreekpunt
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#55C5E8]" />
                  Afspraken op maat
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Introductie */}
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0FA1CF]">
                D.T.G. Cleaning
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F2A57] sm:text-4xl">
                Uw glazenwasser in Putten en de regio
              </h2>

              <div className="mt-6 space-y-5 text-base leading-8 text-[#526174]">
                <p>
                  D.T.G. Cleaning is werkzaam vanuit Putten en verzorgt
                  glasbewassing voor particuliere en zakelijke klanten in
                  de omliggende regio. Daarbij staat persoonlijk contact
                  centraal. U heeft rechtstreeks contact met mij en weet
                  wie de werkzaamheden uitvoert.
                </p>

                <p>
                  Naast glasbewassing kunt u bij mij terecht voor
                  gevelreiniging, het reinigen van zonnepanelen en het
                  schoonmaken van dakgoten. Welke werkzaamheden nodig zijn,
                  bespreken we vooraf.
                </p>

                <p>
                  Ik werk met professionele materialen en gebruik bij
                  glasbewassing osmosewater. De reinigingsmethode stem ik af
                  op de situatie en het te reinigen oppervlak.
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-[#E5ECF3] bg-[#F5F7FA] p-8 sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F2A57] text-white">
                <MapPin className="h-7 w-7" />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-[#0F2A57]">
                Werkzaam in zes plaatsen
              </h3>

              <p className="mt-3 leading-7 text-[#526174]">
                Vanuit Putten ben ik actief in de omliggende plaatsen op de
                Veluwe en in Gelderland.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {steden.map((stad) => (
                  <span
                    key={stad.name}
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#0F2A57]"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-[#0FA1CF]" />
                    {stad.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Zakelijke klanten */}
        <section className="bg-[#F5F7FA] py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0FA1CF]">
                Voor ondernemers en organisaties
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F2A57] sm:text-4xl">
                Zakelijke glasbewassing met persoonlijke aandacht
              </h2>

              <p className="mt-6 text-base leading-8 text-[#526174]">
                Een schoon bedrijfspand draagt bij aan een verzorgde
                uitstraling. Ik verzorg glasbewassing voor bedrijfspanden
                en andere zakelijke locaties in Putten en de omliggende
                plaatsen.
              </p>

              <p className="mt-4 text-base leading-8 text-[#526174]">
                Wilt u uw ramen regelmatig laten reinigen? Dan bespreken
                we samen een onderhoudsafspraak die aansluit op uw pand,
                uw wensen en uw budget. U bepaalt zelf hoe vaak de
                werkzaamheden plaatsvinden.
              </p>

              <Link
                href="/contact/?intent=advies"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-[#0F2A57] transition-colors hover:text-[#0FA1CF]"
              >
                Bespreek de mogelijkheden
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            <div className="rounded-3xl bg-[#0F2A57] p-8 text-white sm:p-10">
              <Building2 className="h-10 w-10 text-[#55C5E8]" />

              <h3 className="mt-6 text-2xl font-bold">
                Een onderhoudsafspraak die bij uw bedrijf past
              </h3>

              <p className="mt-4 leading-7 text-white/75">
                Geen standaardfrequentie die voor iedereen geldt. We
                bespreken wat uw pand nodig heeft en welke planning
                aansluit op uw voorkeur.
              </p>

              <ul className="mt-7 space-y-4">
                {[
                  "Rechtstreeks contact met Dominique",
                  "Glasbewassing afgestemd op uw pand",
                  "Frequentie in overleg",
                  "Duidelijke afspraken vooraf",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-[#55C5E8]" />
                    <span className="text-sm text-white/90">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Lokale werkgebieden */}
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0FA1CF]">
                Mijn werkgebied
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F2A57] sm:text-4xl">
                Glazenwasser bij u in de buurt
              </h2>

              <p className="mt-5 text-lg leading-8 text-[#526174]">
                D.T.G. Cleaning verzorgt glasbewassing in zes plaatsen
                rondom Putten. Bekijk hieronder in welke plaatsen ik
                werkzaam ben.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {steden.map((stad) => (
                <article
                  key={stad.name}
                  className="rounded-2xl border border-[#E5ECF3] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#0FA1CF]/50 hover:shadow-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF7FB] text-[#0FA1CF]">
                    <MapPin className="h-6 w-6" />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-[#0F2A57]">
                    Glazenwasser in {stad.name}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#64748B]">
                    {stad.description}
                  </p>

                  <Link
                    href="/contact/"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#0F2A57] transition-colors hover:text-[#0FA1CF]"
                  >
                    Vraag naar de mogelijkheden
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Diensten */}
        <section className="bg-[#F5F7FA] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0FA1CF]">
                Mijn diensten
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F2A57] sm:text-4xl">
                Meer dan alleen ramen wassen
              </h2>

              <p className="mt-5 text-lg leading-8 text-[#526174]">
                Voor verschillende reinigingswerkzaamheden aan uw woning
                of bedrijfspand kunt u bij D.T.G. Cleaning terecht.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {diensten.map((dienst) => {
                const Icon = dienst.icon;

                return (
                  <div
                    key={dienst.title}
                    className="rounded-2xl border border-[#E5ECF3] bg-white p-7"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF7FB] text-[#0FA1CF]">
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-[#0F2A57]">
                      {dienst.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#64748B]">
                      {dienst.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/schoonmaakdiensten/"
                className="inline-flex items-center gap-2 font-semibold text-[#0F2A57] transition-colors hover:text-[#0FA1CF]"
              >
                Bekijk alle diensten
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Waarom D.T.G. Cleaning */}
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0FA1CF]">
                Persoonlijke service
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F2A57] sm:text-4xl">
                Waarom kiezen voor D.T.G. Cleaning?
              </h2>

              <p className="mt-5 text-lg leading-8 text-[#526174]">
                U weet wie er bij u aan het werk is. Ik vind duidelijke
                communicatie, zorgvuldig werken en afspraken die passen
                bij uw situatie belangrijk.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl bg-[#F5F7FA] p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F2A57] text-white">
                  <UserRound className="h-6 w-6" />
                </div>

                <h3 className="mt-5 text-lg font-bold text-[#0F2A57]">
                  Persoonlijk contact
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#64748B]">
                  U heeft rechtstreeks contact met mij. Korte lijnen en
                  duidelijke communicatie.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F5F7FA] p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F2A57] text-white">
                  <Sparkles className="h-6 w-6" />
                </div>

                <h3 className="mt-5 text-lg font-bold text-[#0F2A57]">
                  Professionele werkwijze
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#64748B]">
                  Ik werk met professionele materialen en stem de
                  reinigingsmethode af op de werkzaamheden.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F5F7FA] p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F2A57] text-white">
                  <CalendarDays className="h-6 w-6" />
                </div>

                <h3 className="mt-5 text-lg font-bold text-[#0F2A57]">
                  Afspraken op maat
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#64748B]">
                  U bepaalt zelf hoe vaak u de reiniging wilt laten
                  uitvoeren. Ik denk graag met u mee.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <FAQSection />

        {/* CTA */}
        <section className="bg-[#F5F7FA] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-[#0F2A57] px-6 py-12 text-center text-white sm:px-12 sm:py-16">
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[#55C5E8]">
              D.T.G. Cleaning
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Op zoek naar een glazenwasser in uw omgeving?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/75">
              Vertel mij wat u nodig heeft. Ik bespreek graag de
              mogelijkheden voor uw woning of bedrijfspand.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/contact/?intent=offerte"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0FA1CF] px-7 py-4 font-semibold text-white transition-colors hover:bg-[#0c8db6]"
              >
                <Mail className="h-5 w-5" />
                Vraag een offerte aan
              </Link>

              <a
                href="tel:0634683019"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Phone className="h-5 w-5" />
                06-34683019
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
