import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  metadataBase: new URL("https://moshelevielectric.co.il"),

  title: {
    default: "משה לוי חשמל | חשמלאי ראשי והנדסאי חשמל",
    template: "%s | משה לוי חשמל",
  },

  description:
    "משה לוי חשמל - חשמלאי ראשי והנדסאי חשמל באזור הקריות, חיפה, עכו והסביבה. איתור תקלות, פחת שקופץ, שקעים ומפסקים, תאורה, שעוני שבת ועבודות בלוחות חשמל.",

  keywords: [
    "חשמלאי",
    "חשמלאי בקריות",
    "חשמלאי בחיפה",
    "חשמלאי בעכו",
    "חשמלאי ראשי",
    "הנדסאי חשמל",
    "פחת שקופץ",
    "איתור תקלות חשמל",
  ],

  openGraph: {
    title: "משה לוי חשמל | חשמלאי ראשי והנדסאי חשמל",
    description:
      "שירותי חשמל לבית ולעסק באזור הקריות, חיפה, עכו והסביבה.",
    url: "https://moshelevielectric.co.il",
    siteName: "משה לוי חשמל",
    type: "website",
    locale: "he_IL",

    images: [
      {
        url: "/og-image.png.png",
        width: 1200,
        height: 630,
        alt: "משה לוי חשמל - חשמלאי ראשי והנדסאי חשמל",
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
    <html lang="he" dir="rtl">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}