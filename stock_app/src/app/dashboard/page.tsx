import prisma from "@/lib/prisma";

export default async function DashboardPage() {
  const [produits, demandes] = await Promise.all([
    prisma.produit.findMany(),
    prisma.demande.findMany(),
  ]);

  const totalStock = produits.reduce((sum, p) => sum + p.quantite, 0);
  const totalDemandes = demandes.length;
  const enAttente = demandes.filter((d) => d.statut === "En attente").length;

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-center">Tableau de bord</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-100 p-6 rounded-lg text-center shadow">
          <h3 className="text-lg font-semibold">Produits en stock</h3>
          <p className="text-2xl font-bold">{totalStock}</p>
        </div>
        <div className="bg-green-100 p-6 rounded-lg text-center shadow">
          <h3 className="text-lg font-semibold">Total des demandes</h3>
          <p className="text-2xl font-bold">{totalDemandes}</p>
        </div>
        <div className="bg-yellow-100 p-6 rounded-lg text-center shadow">
          <h3 className="text-lg font-semibold">Demandes en attente</h3>
          <p className="text-2xl font-bold">{enAttente}</p>
        </div>
      </div>
    </div>
  );
}
