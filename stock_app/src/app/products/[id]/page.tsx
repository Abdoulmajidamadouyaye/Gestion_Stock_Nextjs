import { use } from "react";

type Props = { params: { id: string } };

export default function ProductDetailPage({ params }: Props) {
  return (
    <div className="p-8">
      <h1 className="text-2xl mb-4">Product {params.id}</h1>
      <div>Product details will go here.</div>
    </div>
  );
}
