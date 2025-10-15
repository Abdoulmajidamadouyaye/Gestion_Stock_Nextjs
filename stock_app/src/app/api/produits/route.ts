import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const produits = await prisma.produit.findMany();
    return NextResponse.json(produits);
  } catch (err: any) {
    return NextResponse.json({ message: String(err) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { nom, categorie, quantite } = data ?? {};

    if (!nom || typeof nom !== 'string') {
      return NextResponse.json({ message: 'nom is required' }, { status: 400 });
    }

    const q = Number(quantite ?? 0);
    if (Number.isNaN(q) || q < 0) {
      return NextResponse.json({ message: 'quantite must be a non-negative number' }, { status: 400 });
    }

    const produit = await prisma.produit.create({
      data: { nom, categorie: categorie ?? '', quantite: q },
    });

    const res = NextResponse.json(produit, { status: 201 });
    res.headers.set('Location', `/api/produits/${produit.id}`);
    return res;
  } catch (err: any) {
    return NextResponse.json({ message: String(err) }, { status: 500 });
  }
}
