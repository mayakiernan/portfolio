import type { Metadata } from "next";
import Pointer from "@/components/shared/Pointer";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const sans = Inter({ variable: "--sans", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--editorial", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Maya Kiernan",
    template: "%s | Maya Kiernan",
  },
  description: "Portfolio of Maya Kiernan — researcher, innovator, and maker.",
  metadataBase: new URL("https://mayakiernan.com"),
  openGraph: {
    title: "Maya Kiernan",
    description: "Portfolio of Maya Kiernan — researcher, innovator, and maker.",
    url: "https://mayakiernan.com",
    siteName: "Maya Kiernan",
    images: [{ url: "/onk/main-image.jpg", width: 1200, height: 630, alt: "Maya Kiernan Portfolio" }],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-black">{children}<Pointer /></body>
    </html>
  );
}
