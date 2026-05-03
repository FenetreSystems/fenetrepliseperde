import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://fenetrepliseperde.com.tr"),
  title: {
    default: "Fenetre Plise Perde | Türkiye Üretimi Pliseli Perde – Avrupa'ya Teslimat",
    template: "%s | Fenetre Plise Perde",
  },
  description:
    "Fenetre Systems markasıyla üretilen plise perde modelleri: gece gündüz, blackout, honeycomb, keten ve baskılı çeşitler. Türkiye'nin tüm bölgelerine montaj dahil, Avrupa'ya 4–10 iş günü adrese teslim. Ölçüye özel üretim.",
  keywords: [
    "plise perde",
    "fenetre plise perde",
    "pliseli perde",
    "plise perde modelleri",
    "blackout plise perde",
    "honeycomb perde",
    "gece gündüz plise perde",
    "avrupa plise perde",
    "plise perde fiyatları",
    "türkiye plise perde üretim",
  ],
  alternates: {
    canonical: "https://fenetrepliseperde.com.tr",
  },
  openGraph: {
    title: "Fenetre Plise Perde | Premium Pliseli Perde Üreticisi",
    description:
      "Fenetre Systems üretimiyle plise perde çözümleri. Türkiye genelinde montaj dahil, Avrupa'nın tüm ülkelerine 4–10 günde adrese teslim.",
    url: "https://fenetrepliseperde.com.tr",
    siteName: "Fenetre Plise Perde",
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Fenetre Plise Perde",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fenetre Plise Perde | Premium Pliseli Perde",
    description:
      "Türkiye üretimi premium plise perde. Avrupa'ya 4–10 günde kapı teslim.",
    site: "@FenetreSystems",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "fenetre-plise-perde-google-verify",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,600&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#83bd81" />
        <meta name="geo.region" content="TR-41" />
        <meta name="geo.placename" content="Gebze, Kocaeli" />
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Fenetre Systems – Plise Perde",
              description:
                "Plise perde, honeycomb perde, gece gündüz plise perde ve daha fazlası. Türkiye üretimi, Avrupa teslimat.",
              url: "https://fenetrepliseperde.com.tr",
              telephone: "+905403363873",
              email: "info@fenetresystems.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Cumhuriyet Mah. 2233 Sok. No:4/A",
                addressLocality: "Gebze",
                addressRegion: "Kocaeli",
                postalCode: "41400",
                addressCountry: "TR",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 40.8,
                longitude: 29.43,
              },
              openingHours: "Mo-Sa 08:00-18:00",
              sameAs: [
                "https://www.facebook.com/FenetreSystems/",
                "https://www.instagram.com/fenetresystems/",
                "https://x.com/FenetreSystems",
                "https://www.linkedin.com/company/fenetresystems/",
                "https://tr.pinterest.com/fenetresystems/",
                "https://www.youtube.com/@FenetreSystems",
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Plise Perde Modelleri",
                itemListElement: [
                  { "@type": "Offer", itemOffered: { "@type": "Product", name: "Plise Perde" } },
                  { "@type": "Offer", itemOffered: { "@type": "Product", name: "Gece Gündüz Plise Perde" } },
                  { "@type": "Offer", itemOffered: { "@type": "Product", name: "Blackout Plise Perde" } },
                  { "@type": "Offer", itemOffered: { "@type": "Product", name: "Honeycomb Plise Perde" } },
                ],
              },
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
