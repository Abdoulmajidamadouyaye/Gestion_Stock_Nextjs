import { NextResponse } from "next/server";

export async function POST(req: Request) {
  return NextResponse.json({ message: 'Create request - not implemented' }, { status: 501 });
}

export async function GET() {
  return NextResponse.json({ message: 'List requests - not implemented' }, { status: 501 });
}
