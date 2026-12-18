import { NextResponse } from "next/server"
import { getEffectiveAllies } from "@/lib/admin-db"

export async function GET() {
  const { allies } = await getEffectiveAllies()

  return NextResponse.json(
    { allies },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  )
}
