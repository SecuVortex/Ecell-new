import type { Metadata } from "next";
import { Oswald, Archivo, Archivo_Narrow } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LogoLoader from "@/components/layout/LogoLoader";

const oswald = Oswald({
  weight: "700",
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const archivo = Archivo({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const archivoNarrow = Archivo_Narrow({
  weight: "500",
  subsets: ["latin"],
  variable: "--font-archivo-narrow",
  display: "swap",
});

export const metadata: Metadata = {
  title: "E-Cell GLA University | Entrepreneurship Cell Mathura",
  description:
    "E-Cell GLAU is a student-run non-profit organization inspiring and guiding startups at GLA University, Mathura.",
  keywords: "e-cell, gla university, entrepreneurship, startups, mathura, innovation",
  metadataBase: new URL("https://ecell.gla.ac.in"),
  openGraph: {
    title: "E-Cell GLA University",
    description: "Where students do not just dream, they build.",
    url: "https://ecell.gla.ac.in",
    siteName: "E-Cell GLAU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${archivo.variable} ${archivoNarrow.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "E-Cell GLA University",
              url: "https://ecell.gla.ac.in",
              logo: "https://ecell.gla.ac.in/images/logos/ecell-mark-orange.webp",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-8076527770",
                email: "ecell@gla.ac.in",
              },
              address: {
                "@type": "PostalAddress",
                streetAddress: "17km Stone, NH-19",
                addressLocality: "Mathura",
                postalCode: "281406",
                addressCountry: "IN",
              },
            }),
          }}
        />
      </head>
      <body className="grained min-h-dvh flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <LogoLoader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
