// src/app/page.tsx
export default function Home() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-blue-700">Bienvenue sur la plateforme</h2>
      <p>
        Cette application vous permet de gérer les fournitures bureautiques, toners et demandes de
        matériel en ligne.
      </p>
      <ul className="list-disc pl-6">
        <li>Consultez le stock disponible</li>
        <li>Ajoutez ou modifiez des produits</li>
        <li>Gérez les demandes des utilisateurs</li>
      </ul>
    </section>
  );
}
