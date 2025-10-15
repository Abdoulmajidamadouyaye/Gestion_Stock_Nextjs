type Props = { params: { id: string } };

export default function StockDetailPage({ params }: Props) {
  return (
    <div className="p-8">
      <h1 className="text-2xl mb-4">Produit {params.id}</h1>
      <div>Détails du produit.</div>
    </div>
  );
}
