import { getDictionary } from "@/i18n";
import { dmSans, siteMetadata } from "@/lib/site";
import "../globals.css";

export { viewport } from "@/lib/site";
export const metadata = siteMetadata(getDictionary("pl"));

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={dmSans.variable}>
      <body>{children}</body>
    </html>
  );
}
