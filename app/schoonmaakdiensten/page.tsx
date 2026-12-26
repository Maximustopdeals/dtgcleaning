import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  Droplets,
  Home,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";

import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BackToTop from "@/components/BackToTop";

export const metadata: Metadata = {
  title: "Schoonmaakdiensten in Nijkerk | D.T.G. Cleaning",
  description:
    "Op zoek naar schoonmaakdiensten in Nijkerk? D.T.G. Cleaning verzorgt glasbewassing, gevelreiniging, zonnepanelen reinigen en dakgootonderhoud voor particulieren en bedrijven.",
  alternates: {
    canonical: "https://dtgcleaning.nl/schoonmaakdiensten/",
  },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: "https://dtgcleaning.nl/schoonmaakdiensten/",
    siteName: "D.T.G. Cleaning",
    title: "Schoonmaakdiensten in Nijkerk | D.T.G. Cleaning",
    description:
      "Schoonmaakdiensten in Nijkerk en omgeving. D.T.G. Cleaning verzorgt glasbewassing, gevelreiniging, zonnepanelen reinigen en dakgootonderhoud voor particulieren en bedrijven.",
    images: [
      {
        url: "https://dtgcleaning.nl/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Schoonmaakdiensten van D.T.G. Cleaning",
      },
    ],
  },
};

const diensten = [
  {
    number: "01",
    icon: Sparkles,
    title: "Glasbewassing",
    subtitle: "Voor bedrijven en particulieren",
    description:
      "Schone ramen zorgen voor een verzorgde uitstraling en prettig licht in uw woning of bedrijfspand. Ik verzorg de glasbewassing met aandacht voor het glas en de omgeving.",
    extendedDescription:
      "Of het nu gaat om de ramen van een woning, winkel, kantoor of ander bedrijfspand: ik stem de werkzaamheden af op de situatie. Ook ramen op grotere hoogte kunnen met passend materiaal worden gereinigd. U kunt bij mij terecht voor een eenmalige reiniging of afspraken voor terugkerend onderhoud.",
    features: [
      "Voor woningen en bedrijfspanden",
      "Ook ramen op grotere hoogte",
      "Aandacht voor kozijnen en omgeving",
      "Eenmalige of terugkerende reiniging",
    ],
    image: "/images/glasbewassing.jpg",
    imageAlt: "Glasbewassing door D.T.G. Cleaning",
    imagePosition: "object-center",
    background: "bg-white",
  },
  {
    number: "02",
    icon: Building2,
    title: "Gevelreiniging",
    subtitle: "Een verzorgde uitstraling van uw pand",
    description:
      "Een gevel krijgt dagelijks te maken met weersinvloeden, aanslag en vervuiling. Met een passende reiniging krijgt uw pand weer een verzorgde uitstraling.",
    extendedDescription:
      "De juiste aanpak hangt af van het materiaal, de staat van de gevel en het soort vervuiling. Daarom kijk ik eerst naar de situatie. Vervolgens bespreek ik met u welke reinigingsmethode geschikt is voor uw gevel en de werkzaamheden die nodig zijn.",
    features: [
      "Verwijderen van algemene vervuiling",
      "Aandacht voor het gevelmateriaal",
      "Reiniging afgestemd op de situatie",
      "Voor verschillende typen panden",
    ],
    image: "/images/Gevelreiniging.webp",
    imageAlt: "Gevelreiniging van een pand door D.T.G. Cleaning",
    imagePosition: "object-center",
    background: "bg-[#F5F7FA]",
  },
  {
    number: "03",
    icon: Sun,
    title: "Zonnepanelen reinigen",
    subtitle: "Aandacht voor uw zonnepanelen",
    description:
      "Vuil, stof, pollen en vogeluitwerpselen kunnen zich ophopen op zonnepanelen. Een periodieke reiniging helpt om de panelen schoon en goed onderhouden te houden.",
    extendedDescription:
      "Bij het reinigen van zonnepanelen is een zorgvuldige aanpak belangrijk. Ik houd rekening met het oppervlak en gebruik geschikte materialen om de panelen te reinigen. Wilt u weten of reiniging in uw situatie zinvol is? Dan bespreek ik graag de mogelijkheden met u.",
    features: [
      "Verwijderen van vuil en aanslag",
      "Zorgvuldige aanpak van de panelen",
      "Geschikte materialen voor reiniging",
      "Eenmalig of periodiek onderhoud",
    ],
    image: "/images/zonnepanelen.jpg",
    imageAlt: "Zonnepanelen die professioneel worden gereinigd",
    imagePosition: "object-center",
    background: "bg-white",
  },
  {
    number: "04",
    icon: Droplets,
    title: "Dakgoot reinigen",
    subtitle: "Voorkom ophoping van vuil",
    description:
      "Bladeren, takjes en ander vuil kunnen de doorstroming van uw dakgoten belemmeren. Door uw dakgoten tijdig te laten reinigen, houdt u de waterafvoer vrij.",
    extendedDescription:
      "Verstopte dakgoten kunnen ervoor zorgen dat regenwater niet goed wordt afgevoerd. Dat kan leiden tot overlopende goten en vochtproblemen. Ik verwijder opgehoopt vuil en bekijk waar nodig de bereikbare delen van de waterafvoer.",
    features: [
      "Verwijderen van bladeren en vuil",
      "Aandacht voor een goede waterafvoer",
      "Voor woningen en bedrijfspanden",
      "Onderhoud afgestemd op uw situatie",
    ],
    image: "/images/dakgootreiniging.webp",
    imageAlt: "Dakgootreiniging en onderhoud door D.T.G. Cleaning",
    imagePosition: "object-center",
    background: "bg-[#F5F7FA]",
  },
];

const voordelen = [
  {
    icon: MessageCircle,
    title: "Persoonlijk contact",
    description:
      "U heeft rechtstreeks contact met mij. Ik bespreek uw wensen en denk met u mee over de werkzaamheden.",
  },
  {
    icon: ShieldCheck,
    title: "Zorgvuldige werkwijze",
    description:
      "Ik stem mijn aanpak af op het pand, het oppervlak en de werkzaamheden die nodig zijn.",
  },
  {
    icon: CalendarIcon,
    title: "Afspraken op maat",
    description:
      "U bepaalt zelf of u een eenmalige reiniging wilt of liever terugkerend onderhoud afspreekt.",
  },
  {
    icon: Home,
    title: "Zakelijk en particulier",
    description:
      "Van een woning tot een bedrijfspand: ik bespreek graag wat ik voor u kan betekenen.",
  },
];

function CalendarIcon({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 11h18" />
    </svg>
  );
}

function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0FA1CF]/10">
        <Check className="h-3 w-3 text-[#078BB5]" strokeWidth={2.5} />
      </span>
      <span className="text-sm leading-6 text-[#465466]">
        {children}
      </span>
    </li>
  );
}

export default function SchoonmaakdienstenPage() {
  return (
    <>
      <main className="overflow-hidden">
        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-[#0F2A57] pb-20 pt-32 sm:pb-24 lg:pb-28 lg:pt-40">
          <div
            className="absolute inset-0 -z-10"
            aria-hidden="true"
          >
            <div className="absolute -right-32 -top-32 h-[440px] w-[440px] rounded-full bg-[#0FA1CF]/15 blur-[100px]" />
            <div className="absolute -bottom-48 -left-32 h-[480px] w-[480px] rounded-full bg-[#0FA1CF]/10 blur-[110px]" />
            <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(15,42,87,0.98),rgba(15,42,87,0.88)_55%,rgba(15,42,87,0.96))]" />
          </div>

          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-xs font-semibold tracking-[0.16em] text-white/85 backdrop-blur-sm">
                <Sparkles className="h-4 w-4 text-[#35B9E4]" />
                DIENSTEN VAN D.T.G. CLEANING
              </div>

              <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Schoonmaakdiensten
                <span className="block text-[#55C8EB]">
                  in Nijkerk en omgeving
                </span>
              </h1>

              <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
                Van glasbewassing tot gevelreiniging en van
                zonnepanelen tot dakgoten. Ik verzorg het onderhoud
                van uw woning of bedrijfspand met persoonlijke
                aandacht en duidelijke afspraken.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/contact"
                  className="group inline-flex min-h-14 items-center justify-center rounded-full bg-[#0FA1CF] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-black/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#078BB5] hover:shadow-xl"
                >
                  Bespreek uw wensen
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/over-mij"
                  className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/25 px-8 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:border-white/50 hover:bg-white/10"
                >
                  Meer over Dominique
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-white/65">
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#55C8EB]" />
                  Persoonlijk contact
                </span>
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#55C8EB]" />
                  Duidelijke afspraken
                </span>
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#55C8EB]" />
                  Voor zakelijk en particulier
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTIE */}
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <span className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#078BB5]">
                <span className="h-px w-8 bg-[#0FA1CF]" />
                UW PAND, MIJN AANDACHT
              </span>

              <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#0F2A57] sm:text-4xl">
                Goed onderhoud begint met een passende aanpak
              </h2>
            </div>

            <div className="space-y-5 text-base leading-8 text-[#536174]">
              <p>
                Ieder pand en iedere situatie is anders. Daarom
                bespreek ik vooraf graag wat u wilt laten reinigen
                en wat daarvoor nodig is. Zo weet u waar u aan toe
                bent en kunnen we de werkzaamheden goed afstemmen.
              </p>

              <p>
                Ik werk voor bedrijven, VvE&apos;s en particulieren
                in Nijkerk en omgeving. Of het nu gaat om een
                eenmalige opdracht of terugkerend onderhoud: u
                bepaalt wat bij uw wensen en budget past.
              </p>

              <p>
                Hieronder vindt u een overzicht van de diensten
                die ik aanbied.
              </p>
            </div>
          </div>
        </section>

        {/* DIENSTEN */}
        <section id="diensten" className="scroll-mt-24">
          {diensten.map((dienst, index) => {
            const Icon = dienst.icon;
            const reverse = index % 2 === 1;

            return (
              <section
                key={dienst.number}
                className={`${dienst.background} py-20 sm:py-24 lg:py-28`}
              >
                <div className="mx-auto max-w-7xl px-5 sm:px-8">
                  <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                    {/* PREMIUM FOTOKAART */}
                    <div className={reverse ? "lg:order-2" : ""}>
                      <div className="group relative isolate aspect-[4/3] overflow-hidden rounded-[2rem] bg-[#0F2A57] shadow-[0_24px_60px_-20px_rgba(15,42,87,0.28)] ring-1 ring-black/[0.06] sm:rounded-[2.25rem]">
                        <Image
                          src={dienst.image}
                          alt={dienst.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          quality={90}
                          priority={index === 0}
                          className={`${dienst.imagePosition} object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]`}
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#0F2A57]/75 via-[#0F2A57]/10 to-[#0F2A57]/10 opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

                        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5 sm:p-7">
                          <span className="inline-flex items-center rounded-full border border-white/25 bg-[#0F2A57]/45 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white shadow-lg backdrop-blur-md">
                            D.T.G. Cleaning
                          </span>

                          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/15 text-xs font-semibold tracking-wider text-white backdrop-blur-md">
                            {dienst.number}
                          </span>
                        </div>

                        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                          <div className="mb-3 h-1 w-10 rounded-full bg-[#0FA1CF]" />
                          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/85">
                            Professionele reiniging
                          </p>
                          <p className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                            {dienst.title}
                          </p>
                        </div>

                        <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/15 sm:rounded-[2.25rem]" />
                      </div>
                    </div>

                    {/* DIENSTINFORMATIE */}
                    <div className={reverse ? "lg:order-1" : ""}>
                      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F2A57] shadow-lg shadow-[#0F2A57]/10">
                        <Icon className="h-7 w-7 text-white" strokeWidth={1.7} />
                      </div>

                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#078BB5]">
                        {dienst.subtitle}
                      </span>

                      <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0F2A57] sm:text-4xl">
                        {dienst.title}
                      </h2>

                      <p className="mt-6 text-lg font-medium leading-8 text-[#34465C]">
                        {dienst.description}
                      </p>

                      <p className="mt-4 leading-8 text-[#667386]">
                        {dienst.extendedDescription}
                      </p>

                      <ul className="mt-7 space-y-3">
                        {dienst.features.map((feature) => (
                          <CheckItem key={feature}>
                            {feature}
                          </CheckItem>
                        ))}
                      </ul>

                      <Link
                        href="/contact/?intent=offerte"
                        className="group mt-9 inline-flex items-center rounded-full bg-[#0F2A57] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#0F2A57]/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#173B70] hover:shadow-xl"
                      >
                        Vraag vrijblijvend een offerte aan
                        <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </section>

        {/* WAAROM D.T.G. CLEANING */}
        <section className="bg-white py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <span className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#078BB5]">
                <span className="h-px w-8 bg-[#0FA1CF]" />
                WAAROM D.T.G. CLEANING
                <span className="h-px w-8 bg-[#0FA1CF]" />
              </span>

              <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#0F2A57] sm:text-4xl lg:text-5xl">
                Persoonlijke aandacht bij iedere opdracht
              </h2>

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#667386]">
                U wilt weten wie er bij u aan het werk gaat en
                wat u kunt verwachten. Daarom houd ik het graag
                persoonlijk, duidelijk en overzichtelijk.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {voordelen.map((voordeel) => {
                const Icon = voordeel.icon;

                return (
                  <div
                    key={voordeel.title}
                    className="group rounded-3xl border border-[#E8EDF3] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#0FA1CF]/30 hover:shadow-[0_20px_45px_-25px_rgba(15,42,87,0.25)]"
                  >
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F2A57] transition-colors duration-300 group-hover:bg-[#078BB5]">
                      <Icon className="h-7 w-7 text-white" strokeWidth={1.7} />
                    </div>

                    <h3 className="text-lg font-bold text-[#0F2A57]">
                      {voordeel.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#667386]">
                      {voordeel.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* OSMOSEWATER */}
        <section className="bg-[#F5F7FA] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="relative overflow-hidden rounded-[2rem] bg-[#0F2A57] px-7 py-12 shadow-[0_25px_70px_-30px_rgba(15,42,87,0.4)] sm:px-12 sm:py-14 lg:px-16">
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#0FA1CF]/15 blur-3xl" />

              <div className="relative grid items-center gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/15 bg-white/10">
                  <Droplets className="h-10 w-10 text-[#55C8EB]" strokeWidth={1.5} />
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#55C8EB]">
                    ZORGVULDIG REINIGEN
                  </span>

                  <h2 className="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl">
                    Wat is osmosewater?
                  </h2>

                  <p className="mt-5 max-w-3xl leading-8 text-white/75">
                    Osmosewater is water dat door een speciaal
                    filterproces grotendeels is ontdaan van
                    opgeloste mineralen en andere stoffen. Hierdoor
                    kan het bij geschikte reinigingswerkzaamheden
                    worden gebruikt zonder dat de gebruikelijke
                    mineralen uit leidingwater na het opdrogen
                    achterblijven. Of deze methode geschikt is,
                    hangt af van het oppervlak en de werkzaamheden.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ONDERHOUD OP MAAT */}
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#078BB5]">
                <span className="h-px w-8 bg-[#0FA1CF]" />
                UW WENSEN STAAN CENTRAAL
              </span>

              <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#0F2A57] sm:text-4xl">
                U bepaalt hoe vaak uw pand wordt gereinigd
              </h2>

              <p className="mt-6 leading-8 text-[#667386]">
                Heeft u behoefte aan een eenmalige reiniging of
                wilt u liever terugkerend onderhoud? Dat bepaalt
                u zelf. Ik bespreek graag samen met u wat passend
                is voor uw woning of bedrijfspand.
              </p>

              <p className="mt-4 leading-8 text-[#667386]">
                Daarbij houd ik rekening met uw wensen, de
                situatie en uw budget. Zo maken we duidelijke
                afspraken die bij u passen.
              </p>

              <Link
                href="/contact"
                className="group mt-8 inline-flex items-center font-semibold text-[#078BB5] transition-colors hover:text-[#0F2A57]"
              >
                Bespreek de mogelijkheden
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] bg-[#F5F7FA] p-8 sm:p-10">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#0FA1CF]/10 blur-3xl" />

              <div className="relative space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <Check className="h-6 w-6 text-[#078BB5]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0F2A57]">
                      Eenmalige reiniging
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-[#667386]">
                      Voor wanneer uw pand of oppervlak een
                      schoonmaakbeurt nodig heeft.
                    </p>
                  </div>
                </div>

                <div className="h-px bg-[#DDE5ED]" />

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <Check className="h-6 w-6 text-[#078BB5]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0F2A57]">
                      Terugkerend onderhoud
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-[#667386]">
                      Voor wie graag vooraf afspraken maakt over
                      regelmatig onderhoud.
                    </p>
                  </div>
                </div>

                <div className="h-px bg-[#DDE5ED]" />

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <MessageCircle className="h-6 w-6 text-[#078BB5]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0F2A57]">
                      Persoonlijk advies
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-[#667386]">
                      Samen bekijken we welke aanpak aansluit op
                      uw situatie en wensen.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SLOT CTA */}
        <section className="relative isolate overflow-hidden bg-[#0F2A57] py-20 sm:py-24">
          <div className="absolute inset-0 -z-10">
            <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-[#0FA1CF]/15 blur-[90px]" />
            <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#0FA1CF]/10 blur-[90px]" />
          </div>

          <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
              <MessageCircle className="h-4 w-4 text-[#55C8EB]" />
              PERSOONLIJK CONTACT
            </span>

            <h2 className="mt-7 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Welke werkzaamheden kan ik voor u verzorgen?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/75">
              Bent u benieuwd wat D.T.G. Cleaning voor uw woning
              of bedrijfspand kan betekenen? Neem gerust contact
              op. Ik bespreek graag uw wensen en de mogelijkheden.
            </p>

            <Link
              href="/contact"
              className="group mt-9 inline-flex min-h-14 items-center justify-center rounded-full bg-[#0FA1CF] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-black/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#078BB5] hover:shadow-xl"
            >
              Neem contact op
              <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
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
