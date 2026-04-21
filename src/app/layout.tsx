// app/layout.tsx
import Footer from "@/components/Footer";
import "./globals.css";
import Header from "@/components/Header"; // Importation du composant

// app/layout.tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <Header />
        {/* On ajoute pt-20 pour compenser les 80px de hauteur du Header fixed */}
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
