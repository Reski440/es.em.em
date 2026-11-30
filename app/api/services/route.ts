import { NextResponse } from "next/server";
import { getServices } from "@/lib/provider";

export const dynamic = "force-dynamic";

export async function GET() {
  const { services, source } = await getServices();
  return NextResponse.json({
    source,
    count: services.length,
    services,
  });
}
