"use client";

import { useState } from "react";

type ProductFormData = {
  sku: string;
  name: string;
  category?: string;
  description?: string;
  quantity: number;
  minQuantity: number;
};

export default function ProductForm({
  onSuccess,
}: {
  onSuccess?: (data: any) => void;
}) {
  const [form, setForm] = useState<ProductFormData>({
    sku: "",
    name: "",
    category: "",
    description: "",
    quantity: 0,
    minQuantity: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof ProductFormData>(key: K, value: ProductFormData[K]) {
    setForm((s) => ({ ...s, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!form.sku || !form.name) {
      setError("SKU and name are required");
      return;
    }
    setLoading(true);
    try {
  const res = await fetch('/api/produits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || 'Failed');
      onSuccess?.(data);
    } catch (err: any) {
      setError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-3 max-w-lg">
      <label>
        SKU
        <input
          value={form.sku}
          onChange={(e) => update('sku', e.target.value)}
          className="block w-full mt-1 p-2 border rounded"
        />
      </label>

      <label>
        Name
        <input
          value={form.name}
          onChange={(e) => update('name', e.target.value)}
          className="block w-full mt-1 p-2 border rounded"
        />
      </label>

      <label>
        Category
        <input
          value={form.category}
          onChange={(e) => update('category', e.target.value)}
          className="block w-full mt-1 p-2 border rounded"
        />
      </label>

      <label>
        Description
        <textarea
          value={form.description}
          onChange={(e) => update('description', e.target.value)}
          className="block w-full mt-1 p-2 border rounded"
        />
      </label>

      <label>
        Quantity
        <input
          type="number"
          value={form.quantity}
          onChange={(e) => update('quantity', Number(e.target.value))}
          className="block w-full mt-1 p-2 border rounded"
        />
      </label>

      <label>
        Min Quantity
        <input
          type="number"
          value={form.minQuantity}
          onChange={(e) => update('minQuantity', Number(e.target.value))}
          className="block w-full mt-1 p-2 border rounded"
        />
      </label>

      {error && <div className="text-red-600">{error}</div>}

      <button
        type="submit"
        className="mt-2 bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        disabled={loading}
      >
        {loading ? 'Saving...' : 'Create product'}
      </button>
    </form>
  );
}
