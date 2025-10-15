import dynamic from "next/dynamic";

const ProductForm = dynamic(() => import("@/components/ProductForm"), {
  ssr: false,
});

export default function NewProductPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl mb-4">Create new product</h1>
      <ProductForm onSuccess={(data) => alert('Created product ' + data.id)} />
    </div>
  );
}
