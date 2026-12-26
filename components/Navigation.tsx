"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { path: "/", label: "HOME" },
    { path: "/schoonmaakdiensten", label: "SCHOONMAAKDIENSTEN" },
    { path: "/werkgebied", label: "WERKGEBIED" },
    { path: "/over-mij", label: "OVER MIJ" },
    { path: "/contact", label: "CONTACT" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="/images/logo-dtg-cleaning.webp"
              alt="D.T.G. Cleaning Logo"
              width={220}
              height={56}
              priority
              className="h-14 w-auto"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => {
              const href = link.path === "/" ? "/" : `${link.path}/`;

              const isActive =
                link.path === "/"
                  ? pathname === "/"
                  : pathname === link.path ||
                    pathname.startsWith(`${link.path}/`);

              return (
                <Link
                  key={link.path}
                  href={href}
                  className={`text-sm font-bold tracking-wide transition-colors ${
                    isActive
                      ? "text-[#1a3a52]"
                      : "text-gray-700 hover:text-[#1a3a52]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:0634683019"
              className="flex items-center space-x-2 text-[#1a3a52]"
            >
              <Phone className="w-4 h-4" />
              <span className="font-semibold">06-34683019</span>
            </a>

            <Link
              href="/contact/?intent=offerte"
              className="bg-[#1a3a52] hover:bg-[#2c4a66] text-white rounded-full px-6 py-2 font-semibold"
            >
              Gratis offerte
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={isMobileMenuOpen ? "Menu sluiten" : "Menu openen"}
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-100">
            <div className="flex flex-col space-y-4 pt-4">
              {navLinks.map((link) => {
                const href = link.path === "/" ? "/" : `${link.path}/`;

                const isActive =
                  link.path === "/"
                    ? pathname === "/"
                    : pathname === link.path ||
                      pathname.startsWith(`${link.path}/`);

                return (
                  <Link
                    key={link.path}
                    href={href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`font-bold block ${
                      isActive ? "text-[#1a3a52]" : "text-gray-800"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <a
                href="tel:0634683019"
                className="flex items-center text-[#1a3a52]"
              >
                <Phone className="w-4 h-4 mr-2" />
                06-34683019
              </a>

              <Link
                href="/contact/?intent=offerte"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-[#1a3a52] text-white rounded-full py-3 text-center font-semibold"
              >
                Gratis offerte
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
