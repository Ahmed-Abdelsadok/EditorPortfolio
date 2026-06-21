import { Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { meta } from "@/lib/content";
import Providers from "./providers";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

// Live URL — update this after you deploy (e.g. on Vercel).
const SITE_URL = "https://beri-portfolio.vercel.app";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: meta.title,
  description: meta.description,
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: SITE_URL,
    siteName: "Beri",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sora.variable} ${mono.variable}`}
    >
      <body className="font-sans antialiased grain">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
