import Link from "next/link";

export default function ProductsPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl mb-4">Products</h1>
      <Link href="/products/new" className="text-blue-600 underline">
        Add product
      </Link>
      <div className="mt-6">Product list will go here.</div>
    </div>
  );
}
