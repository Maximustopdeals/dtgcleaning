import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import Navigation from "@/components/Navigation";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1a3a52",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://dtgcleaning.nl"),

  title: {
    default: "Glazenwasser Nijkerk & Putten | D.T.G. Cleaning",
    template: "%s | D.T.G. Cleaning",
  },

  description:
    "Glazenwasser in Nijkerk en Putten nodig? Professionele glasbewassing met osmosewater. Streeploos schoon, vaste planning. Bel 06-34683019.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Glazenwasser Nijkerk & Putten | D.T.G. Cleaning",
    description:
      "Professionele glasbewassing met osmosewater. Streeploos schoon, vaste planning.",
    url: "https://dtgcleaning.nl",
    siteName: "D.T.G. Cleaning",
    images: [
      {
        url: "https://dtgcleaning.nl/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "D.T.G. Cleaning - Glazenwasser Nijkerk",
      },
    ],
    locale: "nl_NL",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  verification: {
    google: "_5VljJ5qUTa9pPBmb4_0XYJROkyX7ijddcGqp535XJE",
  },

  icons: {
    icon: [
      {
        url: "/images/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/images/favicon-48x48.png",
        sizes: "48x48",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/images/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl-NL">
      <body className="antialiased pt-20">
        <Navigation />

        <main>{children}</main>

        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-WVKPZTJ3');`,
          }}
        />

        {/* Google Tag Manager fallback */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WVKPZTJ3"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
      </body>
    </html>
  );
}
