import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/shared/WhatsAppButton";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Neoteric Creative Haus | Creative & Technology Agency",
  description:
    "We turn bold ideas into brands, digital experiences and business solutions. From brand identity and websites to intelligent business systems.",
  keywords: [
    "creative agency",
    "brand identity",
    "web development",
    "AI solutions",
    "digital commerce",
    "software development",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const htmlClassName = montserrat.variable + " h-full antialiased";
  return (
    <html lang="en" className={htmlClassName}>
      <body className="min-h-full flex flex-col">
        <Navigation />
        <main className="flex-1 pt-20">{children}</main>
        <Footer />
              <WhatsAppButton />
      </body>
    </html>
  );
}
