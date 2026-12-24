import type { Metadata, Viewport } from "next";
import { Courier_Prime, Libre_Caslon_Display } from "next/font/google";

import "leaflet/dist/leaflet.css";
import "./globals.css";

const display = Libre_Caslon_Display({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
});

const mono = Courier_Prime({
  weight: ["400", "700"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "GeoIP Service",
  description:
    "See your IP address, where it is, and who provides it. Look up any other IP address or website.",
  keywords: ["geoip", "ip lookup", "ip intelligence", "network analysis"],
  authors: [{ name: "GeoIP Service" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f2ead4",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <head>
        <link
          rel="icon"
          href="/brand/geoip-service-mark.svg"
          type="image/svg+xml"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
