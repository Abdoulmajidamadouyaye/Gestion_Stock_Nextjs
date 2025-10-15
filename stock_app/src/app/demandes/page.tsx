import { prisma } from "@/lib/prisma";
import Link from "next/link";
import type { Demande } from "@prisma/client";

export default async function DemandesPage() {
  try {
    const demandes = await prisma.demande.findMany({
      include: { produit: true },
      orderBy: { createdAt: "desc" },
    });

    return (
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Demandes en ligne</h2>
          <Link href="/demandes/new" className="bg-blue-600 text-white px-4 py-2 rounded-md">
            + Nouvelle demande
          </Link>
        </div>

        {demandes.length === 0 ? (
          <p>Aucune demande enregistrée.</p>
        ) : (
          <table className="min-w-full border border-gray-200 bg-white shadow-sm">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-2 border">Produit</th>
                <th className="p-2 border">Quantité demandée</th>
                <th className="p-2 border">Statut</th>
                <th className="p-2 border">Date</th>
              </tr>
            </thead>
            <tbody>
              {demandes.map((d) => (
                <tr key={d.id}>
                  <td className="border p-2">{(d as any).produit?.nom ?? d.produitId}</td>
                  <td className="border p-2 text-center">{d.quantite}</td>
                  <td className="border p-2">{d.statut}</td>
                  <td className="border p-2">{new Date(d.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    );
  } catch (err: any) {
    // Friendly message if DB is not configured / auth fails
    return (
      <div className="p-6 bg-yellow-50 border border-yellow-200">
        <h2 className="text-xl font-bold text-yellow-800">Problème de connexion à la base de données</h2>
        <p className="mt-2 text-yellow-700">{String(err.message ?? err)}</p>
        <p className="mt-2 text-sm text-gray-600">Vérifiez la variable d'environnement <code>DATABASE_URL</code> dans <code>stock_app/.env</code> et relancez le serveur.</p>
      </div>
    );
  }
}
