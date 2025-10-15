import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

async function resolveParams(paramsOrPromise: any) {
  if (!paramsOrPromise) return undefined;
  if (typeof paramsOrPromise.then === 'function') return await paramsOrPromise;
  return paramsOrPromise;
}

export async function GET(req: Request, context: any) {
  try {
    const params = await resolveParams(context?.params);
    const id = Number(params?.id);
    if (Number.isNaN(id) || id <= 0) return NextResponse.json({ error: 'Identifiant invalide' }, { status: 400 });

    const demande = await prisma.demande.findUnique({ where: { id }, include: { produit: true } });
    if (!demande) return NextResponse.json({ error: 'Demande introuvable' }, { status: 404 });
    return NextResponse.json(demande);
  } catch (err: any) {
    console.error('GET /api/demandes/[id] error', err);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

export async function DELETE(req: Request, context: any) {
  try {
    const params = await resolveParams(context?.params);
    const id = Number(params?.id);
    if (Number.isNaN(id) || id <= 0) return NextResponse.json({ error: 'Identifiant invalide' }, { status: 400 });

    const existing = await prisma.demande.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ error: 'Demande introuvable' }, { status: 404 });

    await prisma.demande.delete({ where: { id } });
    return NextResponse.json({ message: 'Demande supprimée' }, { status: 200 });
  } catch (err: any) {
    console.error('DELETE /api/demandes/[id] error', err);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
