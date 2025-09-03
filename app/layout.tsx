import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import ScrollToHash from "./components/ScrollToHash";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://performance-solutions.co"),
  title: {
    default: "Performance Solutions | Reprogramación de vehículos en Medellín",
    template: "%s | Performance Solutions",
  },
  description:
    "Reprogramación profesional de motores: hasta 33% más potencia y 40% más torque sin modificar el motor. Área metropolitana del Valle de Aburrá.",
  openGraph: {
    title: "Performance Solutions Medellín",
    description:
      "Hasta 33% más caballos y 40% más Nm de torque. Repro segura, sin abrir motor.",
    locale: "es_CO",
    type: "website",
    url: "https://performance-solutions.co",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Performance Solutions - Reprogramación en Medellín",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Performance Solutions",
    description:
      "Reprogramación de vehículos con resultados medibles. Medellín y área metropolitana.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        <ScrollToHash />
        {children}
      </body>
    </html>
  );
}
