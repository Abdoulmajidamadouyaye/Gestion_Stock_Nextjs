import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Gestion de stock bureautique',
  description: 'Application de gestion des fournitures et toners',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-gray-50 text-gray-900">
        <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Gestion de Stock</h1>
          <nav className="space-x-4">
            <Link href="/">Accueil</Link>
            <Link href="/stock">Stock</Link>
            <Link href="/demandes">Demandes</Link>
          </nav>
        </header>
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
