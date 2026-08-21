import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://decor-tents-enterprises.vercel.app"),
  title: {
    default: "Decor Tents Enterprises | We Build the Space. You Create the Moment.",
    template: "%s | Decor Tents Enterprises",
  },
  description:
    "Event planning, tent manufacturing, decor and logistics for memorable events of every scale in Kenya.",
  verification: {
    google: "9pNsymRiJKrd9JPOYBYKQIUHHkeRp1kKQgZEWF7sFKg",
  },
  openGraph: {
    type: "website",
    siteName: "Decor Tents Enterprises",
    title: "Decor Tents Enterprises | We Build the Space. You Create the Moment.",
    description:
      "Event planning, tent manufacturing, decor and logistics for memorable events of every scale in Kenya.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Decor Tents Enterprises",
    description:
      "Event planning, tent manufacturing, decor and logistics for memorable events of every scale in Kenya.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-charcoal font-body pb-20 md:pb-0">
        <TopBar />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
