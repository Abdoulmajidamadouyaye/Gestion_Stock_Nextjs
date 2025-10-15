"use client";
import { useState } from "react";

export default function NewProductPage() {
  const [form, setForm] = useState({ nom: "", categorie: "", quantite: 0 });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    await fetch('/api/produits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    alert('Produit ajouté avec succès');
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
      <h2 className="text-xl font-semibold">Ajouter un produit</h2>

      <input
        type="text"
        placeholder="Nom du produit"
        className="w-full border p-2"
        onChange={(e) => setForm({ ...form, nom: e.target.value })}
        required
      />
      <input
        type="text"
        placeholder="Catégorie"
        className="w-full border p-2"
        onChange={(e) => setForm({ ...form, categorie: e.target.value })}
        required
      />
      <input
        type="number"
        placeholder="Quantité"
        className="w-full border p-2"
        onChange={(e) => setForm({ ...form, quantite: Number(e.target.value) })}
        required
      />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        Enregistrer
      </button>
    </form>
  );
}
