import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Header from "@/components/Header";
import "./globals.css";

const bricolage = localFont({
  src: "../fonts/bricolage.woff2",
  variable: "--font",
  weight: "200 800",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
});

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: { default: "Adeleke Femi, painter, Lagos", template: "%s, Adeleke Femi" },
  description:
    "Contemporary visual artist from Osun State, based in Lagos. Thickly built mixed media paintings about youth, identity and the people we lean on.",
  openGraph: { siteName: "Adeleke Femi", type: "website", images: ["/og.jpg"] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#e4e5e5" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={bricolage.variable} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
