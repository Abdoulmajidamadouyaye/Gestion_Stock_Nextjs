import { NextResponse } from "next/server";

export async function GET(req: Request) {
  return NextResponse.json({ message: 'Get stock item - not implemented' }, { status: 501 });
}

export async function PUT(req: Request) {
  return NextResponse.json({ message: 'Update stock item - not implemented' }, { status: 501 });
}

export async function DELETE(req: Request) {
  return NextResponse.json({ message: 'Delete stock item - not implemented' }, { status: 501 });
}
