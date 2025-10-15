import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const demandes = await prisma.demande.findMany({ include: { produit: true }, orderBy: { createdAt: 'desc' } });
    return NextResponse.json(demandes);
  } catch (err) {
    console.error('GET /api/demandes error', err);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const nomDemandeur = String(body?.nomDemandeur ?? '').trim();
    const produitId = Number(body?.produitId);
    const quantite = Number(body?.quantite ?? 0);

    if (!nomDemandeur) {
      return NextResponse.json({ error: 'nomDemandeur est requis' }, { status: 400 });
    }
    if (!produitId || produitId <= 0) {
      return NextResponse.json({ error: 'produitId est requis' }, { status: 400 });
    }
    if (Number.isNaN(quantite) || quantite <= 0) {
      return NextResponse.json({ error: 'quantite doit être un nombre positif' }, { status: 400 });
    }

    const result = await prisma.$transaction(async (tx) => {
      const produit = await tx.produit.findUnique({ where: { id: produitId } });
      if (!produit) throw new Error('NOT_FOUND');
      if (produit.quantite < quantite) throw new Error('OUT_OF_STOCK');

  const demande = await tx.demande.create({ data: { nomDemandeur, quantite, produitId } });

      await tx.produit.update({ where: { id: produitId }, data: { quantite: produit.quantite - quantite } });
      return demande;
    });

    const res = NextResponse.json(result, { status: 201 });
    res.headers.set('Location', `/api/demandes/${(result as any).id}`);
    return res;
  } catch (err: any) {
    console.error('POST /api/demandes error', err?.message ?? err);
    if (err?.message === 'NOT_FOUND') return NextResponse.json({ error: 'Produit non trouvé' }, { status: 404 });
    if (err?.message === 'OUT_OF_STOCK') return NextResponse.json({ error: 'Stock insuffisant' }, { status: 400 });
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
