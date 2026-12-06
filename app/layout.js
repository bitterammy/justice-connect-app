import { Playfair_Display, Jost } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Providers from "@/components/Providers";
import { getSettings } from "@/lib/db";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const jost = Jost({ subsets: ["latin"], variable: "--font-body", display: "swap", weight: ["300", "400", "500", "600"] });

export const metadata = {
  title: {
    default: "Justice Connect — Find a USA Attorney You Can Trust",
    template: "%s | Justice Connect",
  },
  description:
    "Justice Connect is a free USA attorney directory. Search by state and practice area, read guides, and connect with real attorneys — free listings for law firms.",
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "Justice Connect — Find a USA Attorney You Can Trust",
    description:
      "Free USA attorney directory. Search by state and practice area, read legal guides, and connect with real attorneys.",
    url: "https://www.tasdi.foo",
    siteName: "Justice Connect",
    type: "website",
    images: [
      {
        url: "https://www.tasdi.foo/og-image.png",
        width: 1200,
        height: 630,
        alt: "Justice Connect — Find a USA Attorney You Can Trust",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Justice Connect — Find a USA Attorney You Can Trust",
    description:
      "Free USA attorney directory. Search by state and practice area, read legal guides, and connect with real attorneys.",
    images: ["https://www.tasdi.foo/og-image.png"],
  },
};

export const viewport = {
  themeColor: "#f6f1e6",
};

export default async function RootLayout({ children }) {
  let settings = {};
  try { settings = await getSettings(); } catch { /* db not configured yet */ }
  return (
    <html lang="en">
      <head>
        <meta name="google-adsense-account" content="ca-pub-7413350411605789" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7413350411605789" crossOrigin="anonymous"></script>
      </head>
      <body className={`${playfair.variable} ${jost.variable}`}>
        <Providers>
        {settings.announcement ? (
          <div className="announcement-bar">{settings.announcement}</div>
        ) : null}
        <SiteHeader siteName={settings.site_name || "Justice Connect"} />
        <main className="main">{children}</main>
        <SiteFooter
          siteName={settings.site_name || "Justice Connect"}
          contactEmail={settings.contact_email || ""}
          contactPhone={settings.contact_phone || ""}
        />
        </Providers>
      </body>
    </html>
  );
}
