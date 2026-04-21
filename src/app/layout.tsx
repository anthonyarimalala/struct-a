import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Struct-A | Maîtrise d'œuvre, permis de construire et plans",
  description:
    "Struct-A vous accompagne de la conception des plans à l'obtention du permis de construire.",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: Readonly<RootLayoutProps>) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-[#fdfdfd] text-[#0F1C2E]">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
