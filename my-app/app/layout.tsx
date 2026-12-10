import type { Metadata } from "next";
import { Manrope, Nunito_Sans, Cormorant_Garamond } from "next/font/google";
import FloatingCTA from "@/components/FloatingCTA";
import { SITE_URL, pageMeta } from "@/lib/meta";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
const nunito = Nunito_Sans({ variable: "--font-nunito", subsets: ["latin"], weight: ["300", "400", "600", "700"] });
const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMeta({
    title: "Tagged Skin Clinic | New homepage, by Hizmedia",
    description: "A working mock of the new Tagged Skin Clinic homepage: DPN and skin tag removal in Marylebone, London, with booking on Fresha. Built by Hizmedia.",
    path: "/",
  }),
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${manrope.variable} ${nunito.variable} ${cormorant.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Hide reveal elements only when JS is running, before first paint (no flash, no-JS safe). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('reveal-ready')" }} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <FloatingCTA />
      </body>
    </html>
  );
}
