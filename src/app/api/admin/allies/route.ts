import { NextRequest, NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import { getAuthenticatedAdmin } from "@/lib/admin-auth"
import {
  deleteAllyPartner,
  getEffectiveAllies,
  reorderAllyPartners,
  restoreBaseAllyPartner,
  saveAllyPartner,
} from "@/lib/admin-db"
import {
  DEFAULT_ALLY_PARTNERS,
  normalizeAllyWhatsAppBase,
  type AdminAllyFormInput,
  type AllyAccent,
  type AllyIconName,
} from "@/data/allies"

async function resolveWhatsAppShortLinkIfNeeded(
  rawInput: string
): Promise<string> {
  const normalized = normalizeAllyWhatsAppBase(rawInput)
  if (!/^https:\/\/(wa\.me|api\.whatsapp\.com)\/message\//i.test(normalized)) {
    return normalized
  }

  try {
    const res = await fetch(normalized, {
      headers: {
        "User-Agent": "WhatsApp/2.23.20.0",
        "Accept-Language": "es-PE,es;q=0.9",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(3500),
      cache: "no-store",
    })
    if (res.ok) {
      const html = await res.text()
      const phoneMatch = html.match(/phone=(\d{9,15})/i)
      if (phoneMatch?.[1]) {
        return `https://wa.me/${phoneMatch[1]}`
      }
    }
  } catch {
    // Keep original short link safely if lookup times out
  }

  return normalized
}

export async function GET() {
  const session = await getAuthenticatedAdmin()
  if (!session) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })
  }

  const { allies, deletedIds, customIds, modifiedIds } =
    await getEffectiveAllies()
  const deletedBaseAllies = DEFAULT_ALLY_PARTNERS.filter((a) =>
    deletedIds.includes(a.id)
  )

  return NextResponse.json(
    {
      allies,
      deletedBaseAllies,
      customIds,
      modifiedIds,
    },
    { headers: { "Cache-Control": "no-store" } }
  )
}

export async function POST(req: NextRequest) {
  const session = await getAuthenticatedAdmin()
  if (!session) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })
  }

  try {
    const body = (await req.json()) as Partial<AdminAllyFormInput>
    const name = String(body.name ?? "").trim()
    const category = String(body.category ?? "").trim()
    const description = String(body.description ?? "").trim()
    const rawWhatsapp = String(body.whatsappInput ?? "").trim()
    const whatsappMessage = String(body.whatsappMessage ?? "").trim()
    const ctaLabel = String(body.ctaLabel ?? "").trim()
    const accent = String(body.accent ?? "sky") as AllyAccent
    const icon = String(body.icon ?? "sparkles") as AllyIconName
    const id = body.id ? String(body.id).trim() : undefined
    const sortOrder =
      typeof body.sortOrder === "number" ? body.sortOrder : undefined

    if (!name) {
      return NextResponse.json(
        { error: "El nombre del aliado es obligatorio." },
        { status: 400 }
      )
    }
    if (!category) {
      return NextResponse.json(
        { error: "El rubro o categoría del aliado es obligatorio." },
        { status: 400 }
      )
    }
    if (!description) {
      return NextResponse.json(
        { error: "La descripción breve es obligatoria." },
        { status: 400 }
      )
    }
    if (!rawWhatsapp) {
      return NextResponse.json(
        { error: "Debes ingresar el número o enlace de WhatsApp del aliado." },
        { status: 400 }
      )
    }

    const resolvedWhatsapp = await resolveWhatsAppShortLinkIfNeeded(rawWhatsapp)

    const saved = await saveAllyPartner({
      id,
      name,
      category,
      description,
      ctaLabel,
      whatsappInput: resolvedWhatsapp,
      whatsappMessage,
      accent,
      icon,
      sortOrder,
    })

    revalidatePath("/", "layout")
    revalidatePath("/arequipa")

    return NextResponse.json({
      ok: true,
      ally: saved,
    })
  } catch (err) {
    console.error("[api/admin/allies POST] Error:", err)
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Error al guardar el aliado.",
      },
      { status: 500 }
    )
  }
}

export async function PATCH(req: NextRequest) {
  const session = await getAuthenticatedAdmin()
  if (!session) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })
  }

  try {
    const body = (await req.json()) as {
      action?: "restore" | "reorder"
      id?: string
      orderedIds?: string[]
    }

    if (body.action === "restore") {
      const id = String(body.id ?? "").trim()
      if (!id) {
        return NextResponse.json(
          { error: "Falta el identificador del aliado a restaurar." },
          { status: 400 }
        )
      }
      await restoreBaseAllyPartner(id)
      revalidatePath("/", "layout")
      revalidatePath("/arequipa")
      return NextResponse.json({ ok: true })
    }

    if (body.action === "reorder" && Array.isArray(body.orderedIds)) {
      await reorderAllyPartners(body.orderedIds.map(String))
      revalidatePath("/", "layout")
      revalidatePath("/arequipa")
      return NextResponse.json({ ok: true })
    }

    return NextResponse.json({ error: "Acción no válida." }, { status: 400 })
  } catch (err) {
    console.error("[api/admin/allies PATCH] Error:", err)
    return NextResponse.json(
      { error: "Error al actualizar el listado de aliados." },
      { status: 500 }
    )
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getAuthenticatedAdmin()
  if (!session) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })
  }

  try {
    const { searchParams } = new URL(req.url)
    const id = (searchParams.get("id") ?? "").trim()
    if (!id) {
      return NextResponse.json(
        { error: "Falta el identificador del aliado a eliminar." },
        { status: 400 }
      )
    }

    await deleteAllyPartner(id)
    revalidatePath("/", "layout")
    revalidatePath("/arequipa")

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("[api/admin/allies DELETE] Error:", err)
    return NextResponse.json(
      { error: "Error al eliminar el aliado." },
      { status: 500 }
    )
  }
}
