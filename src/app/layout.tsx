import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const title = "PION.ier — mobilne mikrolaboratorium hydroponiczne dla edukacji";
const description =
  "PION.ier to mobilne mikrolaboratorium hydroponiczne z kompletem materiałów edukacyjnych. Wdrażamy je w szkołach, instytucjach i społecznościach lokalnych – razem z samorządami i partnerami biznesowymi.";

export const metadata: Metadata = {
  metadataBase: new URL("https://pion-ier.eu"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "/",
    siteName: "PION.ier",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#173c26",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className={dmSans.variable}>
      <body>{children}</body>
    </html>
  );
}
