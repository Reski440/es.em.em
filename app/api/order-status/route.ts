import { NextResponse } from "next/server";
import { getOrderStatus } from "@/lib/provider";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("id")?.trim() ?? "";
  if (!/^\d+$/.test(id)) {
    return NextResponse.json(
      { error: "ID order tidak valid. Masukkan angka saja." },
      { status: 400 }
    );
  }
  try {
    const data = await getOrderStatus(id);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Gagal menghubungi provider. Coba lagi sebentar lagi." },
      { status: 502 }
    );
  }
}
