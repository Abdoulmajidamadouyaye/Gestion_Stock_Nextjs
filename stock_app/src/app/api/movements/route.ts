import { NextResponse } from "next/server";

export async function POST(req: Request) {
  return NextResponse.json({ message: 'Create movement - not implemented' }, { status: 501 });
}

export async function GET() {
  return NextResponse.json({ message: 'List movements - not implemented' }, { status: 501 });
}
