import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Famille et Culture en Ruralité",
  description: "Association culturelle proposant des activités variées : yoga, anglais, chorale, théâtre, ateliers parents-enfants et journées culture du monde.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navigation />
        <main>{children}</main>
        <footer className="bg-gray-800 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-lg font-bold mb-4">Famille et Culture en Ruralité</h3>
                <p className="text-gray-300">
                  Association dédiée au développement culturel et au bien-être 
                  au cœur de la campagne.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-4">Contact</h3>
                <div className="text-gray-300 space-y-2">
                  <p>📧 contact@famille-culture-ruralite.fr</p>
                  <p>📞 05 12 34 56 78</p>
                  <p>📍 Place du Village, 12345 Campagne-sur-Loire</p>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-4">Horaires</h3>
                <div className="text-gray-300 space-y-2">
                  <p>Secrétariat :</p>
                  <p>Mardi et Jeudi : 14h-17h</p>
                  <p>Samedi : 9h-12h</p>
                </div>
              </div>
            </div>
            <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2025 Famille et Culture en Ruralité. Tous droits réservés.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
