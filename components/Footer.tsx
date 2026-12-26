import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Mail,
  Phone,
  Sparkles,
  FileText,
} from "lucide-react";

const quickLinks = [
  { path: "/", label: "Home" },
  { path: "/schoonmaakdiensten", label: "Schoonmaakdiensten" },
  { path: "/over-mij", label: "Over mij" },
  { path: "/contact", label: "Contact" },
];

const workAreas = [
  "Nijkerk",
  "Putten",
  "Barneveld",
  "Ermelo",
  "Harderwijk",
  "Voorthuizen",
];

export default function Footer() {
  return (
    <footer className="bg-[#0F2A57] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Bedrijfsinformatie */}
          <div>
            <Link href="/" aria-label="D.T.G. Cleaning, home">
              <Image
                src="/images/logo-dtg-cleaning-footer.png"
                alt="D.T.G. Cleaning"
                width={180}
                height={102}
                className="mb-5 h-16 w-auto object-contain"
              />
            </Link>

            <p className="mb-5 max-w-sm text-sm leading-6 text-white/75">
              Ik verzorg professionele glasbewassing en reinigingswerk
              voor bedrijven en particulieren. Met aandacht voor uw pand,
              vakmanschap en persoonlijk contact.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
              <Sparkles
                className="h-4 w-4 shrink-0 text-[#45C5E8]"
                aria-hidden="true"
              />
              <span className="text-sm font-semibold">
                Glashelder vakwerk. Elke keer weer.
              </span>
            </div>
          </div>

          {/* Snelle links */}
          <div>
            <h2 className="mb-5 text-lg font-semibold">Snelle links</h2>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="group flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-white"
                  >
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#45C5E8] transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Werkgebied */}
          <div>
            <h2 className="mb-5 text-lg font-semibold">Werkgebied</h2>

            <div className="mb-4 flex items-start gap-3">
              <MapPin
                className="mt-0.5 h-5 w-5 shrink-0 text-[#45C5E8]"
                aria-hidden="true"
              />
              <div>
                <p className="font-medium">Werkzaam vanuit Putten</p>
                <p className="mt-1 text-sm leading-6 text-white/75">
                  Voor bedrijven en particulieren in de regio.
                </p>
              </div>
            </div>

            <p className="text-sm leading-6 text-white/75">
              {workAreas.join(" · ")}
            </p>

            <Link
              href="/werkgebied"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#45C5E8]"
            >
              Bekijk het werkgebied
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Contact en bedrijfsgegevens */}
          <div>
            <h2 className="mb-5 text-lg font-semibold">Contact</h2>

            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:info@dtgcleaning.nl"
                  className="flex items-center gap-3 text-sm text-white/75 transition-colors hover:text-white"
                >
                  <Mail
                    className="h-5 w-5 shrink-0 text-[#45C5E8]"
                    aria-hidden="true"
                  />
                  info@dtgcleaning.nl
                </a>
              </li>

              <li>
                <a
                  href="tel:+31634683019"
                  className="flex items-center gap-3 text-sm text-white/75 transition-colors hover:text-white"
                >
                  <Phone
                    className="h-5 w-5 shrink-0 text-[#45C5E8]"
                    aria-hidden="true"
                  />
                  +31 6 34683019
                </a>
              </li>

              <li>
                <div className="flex items-center gap-3 text-sm text-white/75">
                  <FileText
                    className="h-5 w-5 shrink-0 text-[#45C5E8]"
                    aria-hidden="true"
                  />
                  <span>
                    KvK-nummer: 82085749
                  </span>
                </div>
              </li>
            </ul>

            <Link
              href="/contact/?intent=offerte"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0FA1CF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0D8DB6]"
            >
              Vraag een offerte aan
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Onderste gedeelte */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="mb-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <a
              href="/algemene-voorwaarden.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              Algemene voorwaarden
            </a>

            <a
              href="/privacy-verklaring.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              Privacyverklaring
            </a>

            <a
              href="/disclaimer.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              Disclaimer
            </a>
          </div>

          <div className="text-center">
            <p className="text-sm text-white/60">
              © {new Date().getFullYear()} D.T.G. Cleaning | Alle rechten voorbehouden
            </p>

            <p className="mt-2 text-sm text-white/60">
              Webdesign door{" "}
              <a
                href="https://www.webboostpartner.nl"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white/80 underline underline-offset-4 transition-colors hover:text-white"
              >
                WebBoost Partner
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
