import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export default async function StockPage() {
  const produits = await prisma.produit.findMany();

  return (
    <div>
  <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Stock actuel</h2>
        <Link href="/stock/new" className="bg-blue-600 text-white px-4 py-2 rounded">
          + Ajouter un produit
        </Link>
      </div>

      <table className="min-w-full border border-gray-200 bg-white shadow-sm">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Nom</th>
            <th className="p-2 border">Catégorie</th>
            <th className="p-2 border">Quantité</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {produits.map((p) => (
            <tr key={p.id}>
              <td className="border p-2">{p.nom}</td>
              <td className="border p-2">{p.categorie}</td>
              <td className="border p-2 text-center">{p.quantite}</td>
              <td className="border p-2 text-center">
                <Link href={`/stock/${p.id}`} className="text-blue-600 hover:underline">
                  Détails
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
