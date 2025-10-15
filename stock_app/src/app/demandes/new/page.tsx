"use client";

import { useState, useEffect } from 'react';

export default function NewDemandePage() {
  const [produits, setProduits] = useState<any[]>([]);
  const [form, setForm] = useState({
    nomDemandeur: '',
    produitId: '',
    quantite: 1,
  });

  useEffect(() => {
    fetch('/api/produits')
      .then((res) => res.json())
      .then(setProduits);
  }, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const res = await fetch('/api/demandes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      alert('Demande envoyée avec succès !');
    } else {
      alert('Erreur lors de l’envoi.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
      <h2 className="text-xl font-semibold">Nouvelle demande</h2>

      <input
        type="text"
        placeholder="Votre nom complet"
        className="w-full border p-2"
        onChange={(e) => setForm({ ...form, nomDemandeur: e.target.value })}
        required
      />

      <select
        className="w-full border p-2"
        aria-label="Produit demandé"
        onChange={(e) => setForm({ ...form, produitId: e.target.value })}
        required
      >
        <option value="">-- Sélectionnez un produit --</option>
        {produits.map((p) => (
          <option key={p.id} value={p.id}>
            {p.nom} ({p.quantite} en stock)
          </option>
        ))}
      </select>

      <input
        type="number"
        placeholder="Quantité"
        min="1"
        className="w-full border p-2"
        onChange={(e) => setForm({ ...form, quantite: Number(e.target.value) })}
        required
      />

      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        Envoyer la demande
      </button>
    </form>
  );
}
