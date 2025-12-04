// Next.js API route that returns random animals.
// Validated with Zod and marked dynamic to avoid caching.
import { NextResponse } from "next/server";
import { AnimalsResponseSchema, generateAnimals } from "@/lib/zoo";

export const dynamic = "force-dynamic";

export async function GET() {
  const payload = {
    generatedAt: new Date().toISOString(),
    animals: generateAnimals(18),
  };

  const parsed = AnimalsResponseSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid data" }, { status: 500 });
  }
  return NextResponse.json(parsed.data);
}
