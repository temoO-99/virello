import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/hooks/useLanguage";

export const metadata: Metadata = {
  title: "Virello | Premium Digital Agency",
  description: "From high-converting websites to enterprise-grade ERP systems, we transform ideas into scalable digital solutions.",
  keywords: ["web development", "ERP", "UI/UX design", "digital agency", "business automation"],
  authors: [{ name: "Virello" }],
  openGraph: {
    title: "Virello | Premium Digital Agency",
    description: "We build digital products that drive business growth.",
    type: "website",
    locale: "en_US",
    alternateLocale: "ar_SA",
  },
  twitter: {
    card: "summary_large_image",
    title: "Virello | Premium Digital Agency",
    description: "We build digital products that drive business growth.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="overflow-x-hidden">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
