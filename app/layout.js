import { Inter, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { LangProvider } from "../lib/lang";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FloatingButtons } from "../components/Sections";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const arabic = Noto_Sans_Arabic({ variable: "--font-arabic", subsets: ["arabic"], weight: ["400", "500", "600", "700", "800"] });

export const metadata = {
  title: "CoreShield Solutions | Riyadh Flooring & Waterproofing",
  description: "CoreShield Solutions delivers industrial flooring, polished concrete, waterproofing and tank lining systems across Riyadh, Saudi Arabia.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "CoreShield Solutions | Riyadh Flooring & Waterproofing",
    description: "Industrial-grade floors and waterproofing systems installed to spec in Riyadh.",
    type: "website",
  },
  twitter: { card: "summary_large_image", site: "@CoreShield" },
  authors: [{ name: "CoreShield Solutions" }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${arabic.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <LangProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingButtons />
        </LangProvider>
      </body>
    </html>
  );
}
