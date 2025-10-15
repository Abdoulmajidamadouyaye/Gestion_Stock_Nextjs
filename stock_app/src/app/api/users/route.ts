import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: 'List users - not implemented' }, { status: 501 });
}

export async function POST(req: Request) {
  return NextResponse.json({ message: 'Create user - not implemented' }, { status: 501 });
}
