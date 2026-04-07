// app/api/tracks/[trackId]/route.ts

import { NextRequest, NextResponse } from "next/server";

const API_BASE = process.env.API_URL ?? "http://localhost:8000";

type Params = { params: Promise<{ trackId: string }> };

export async function GET(_req: NextRequest, { params }: Params) {
  const { trackId } = await params;
  const res = await fetch(`${API_BASE}/tracks/${trackId}`);
  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}

export async function PATCH(req: NextRequest, { params }: Params) {
  const { trackId } = await params;
  const body = await req.json();
  const res = await fetch(`${API_BASE}/tracks/${trackId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const { trackId } = await params;
  const res = await fetch(`${API_BASE}/tracks/${trackId}`, {
    method: "DELETE",
  });
  if (res.status === 204) {
    return new NextResponse(null, { status: 204 });
  }
  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}
