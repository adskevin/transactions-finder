import { NextResponse } from "next/server";
import { listTransactions } from "@/lib/transactions-store";

export async function GET() {
  const data = await listTransactions();
  return NextResponse.json({ data });
}
