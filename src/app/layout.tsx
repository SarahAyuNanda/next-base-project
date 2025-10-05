import { GoogleAnalytic } from "@/components/molecules";
import { RootTemplate } from "@/components/templates";
import { GENERAL } from "@/lib/constants";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import { ReactNode } from "react";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: {
    template: `%s | ${GENERAL.APP_NAME}`,
    absolute: GENERAL.APP_NAME,
  },
  description: GENERAL.APP_DESCRIPTION,
  alternates: {
    canonical: GENERAL.APP_URL,
    languages: {
      "id-ID": "/id-ID",
    },
  },
  icons: {
    shortcut: "/public/images/logo.webp",
    apple: "/public/images/logo.webp",
  },
  openGraph: {
    title: GENERAL.APP_NAME,
    description: GENERAL.APP_DESCRIPTION,
    url: GENERAL.APP_AUTHOR_URL,
    type: "website",
    siteName: GENERAL.APP_NAME,
    images: {
      url: GENERAL.APP_LOGO,
      alt: GENERAL.APP_NAME,
      width: 400,
      height: 400,
    },
    locale: "id-ID",
    countryName: "Indonesia",
    emails: [GENERAL.APP_AUTHOR_EMAIL],
    phoneNumbers: [GENERAL.APP_AUTHOR_PHONE],
  },
  authors: [
    {
      name: GENERAL.APP_AUTHOR,
      url: GENERAL.APP_AUTHOR_URL,
    },
  ],
  keywords: [
    "SINIKTALA",
    "SINIKTALA LAN",
    "SINIKTALA Lembaga Administrasi Negara",
  ],
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

if (typeof window !== "undefined") {
  if (typeof window !== "undefined") {
    window.addEventListener("unhandledrejection", (event) => {
      console.error("Unhandled promise rejection:", event.reason);
      event.preventDefault();
    });

    window.addEventListener("error", (event) => {
      console.error("Global error handler:", event);
      event.preventDefault();
    });
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <GoogleAnalytic />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} font-poppins text-brand-text w-full bg-white text-sm antialiased`}
        suppressHydrationWarning={false}
      >
        <RootTemplate>{children}</RootTemplate>
      </body>
    </html>
  );
}
