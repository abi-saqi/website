import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ThemeScript } from "@/components/layout/theme-script";
import { LeadModalProvider } from "@/components/providers/lead-modal-provider";

/**
 * Archivo, and only Archivo.
 *
 * The brand system specifies three weights of one family and no second Latin
 * typeface anywhere — which rules out the separate mono that used to set
 * numbers and IDs. Archivo carries tabular figures, so `.font-mono-tabular`
 * now asks Archivo for aligned digits instead of loading JetBrains Mono. One
 * family, aligned numerals, one less font request.
 */
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const title = "Saqi.ai — Omnichannel CRM for sales and marketing teams";
const description =
  "One CRM for the whole revenue team: pipeline and deal automation, campaigns and nudges, and an agent inbox spanning website, WhatsApp, Instagram, RCS, voice, and ads — all on a single live customer profile.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://saqi.ai"),
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description:
      "The omnichannel engagement platform that unifies lead capture, qualification, campaigns, and real-time customer insight in one place.",
    type: "website",
    url: "/",
    siteName: "Saqi.ai",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Saqi.ai — Market. Capture. Qualify. Convert, in real time.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "The omnichannel engagement platform that unifies lead capture, qualification, campaigns, and real-time customer insight in one place.",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} h-full`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="grain min-h-full flex flex-col bg-background text-foreground antialiased selection:bg-e200 selection:text-e900">
        <LeadModalProvider>
          <SmoothScroll>
            <ScrollProgress />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </SmoothScroll>
        </LeadModalProvider>
      </body>
    </html>
  );
}
