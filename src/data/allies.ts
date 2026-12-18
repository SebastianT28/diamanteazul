export type AllyAccent = "pink" | "sky" | "peach" | "lavender"

export type AllyIconName =
  | "sparkles"
  | "store"
  | "coffee"
  | "building"
  | "gift"
  | "utensils"
  | "camera"
  | "music"
  | "cake"
  | "heart"

export interface AllyPartner {
  id: string
  category: string
  name: string
  description: string
  ctaLabel: string
  whatsappInput: string
  whatsappMessage: string
  accent: AllyAccent
  icon: AllyIconName
  sortOrder: number
  updatedAt?: number
}

export interface AdminAllyFormInput {
  id?: string
  category: string
  name: string
  description: string
  ctaLabel?: string
  whatsappInput: string
  whatsappMessage: string
  accent: AllyAccent
  icon: AllyIconName
  sortOrder?: number
}

export const ALLY_ACCENT_OPTIONS: {
  value: AllyAccent
  label: string
}[] = [
  { value: "pink", label: "Rosa Pastel" },
  { value: "sky", label: "Celeste Diamante" },
  { value: "peach", label: "Durazno Suave" },
  { value: "lavender", label: "Lavanda Pastel" },
]

export const ALLY_ICON_OPTIONS: {
  value: AllyIconName
  label: string
}[] = [
  { value: "sparkles", label: "Decoración" },
  { value: "store", label: "Carritos / Stand" },
  { value: "coffee", label: "Snacks / Café" },
  { value: "building", label: "Local de eventos" },
  { value: "cake", label: "Pastelería" },
  { value: "utensils", label: "Catering" },
  { value: "gift", label: "Sorpresas / Boxes" },
  { value: "camera", label: "Foto y Video" },
  { value: "music", label: "Música / Show" },
  { value: "heart", label: "Eventos / Otros" },
]

export const DEFAULT_ALLY_WHATSAPP_MESSAGE =
  "Buen día, los contacto desde la web de Diamante Azul y quisiera información y cotización sobre su servicio para un evento."

export function normalizeAllyWhatsAppBase(rawInput: string): string {
  const trimmed = rawInput.trim()
  if (!trimmed) return ""

  // Full URL already supplied (wa.me, api.whatsapp.com, etc.)
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed)
      // Remove any pre-existing text param so whatsappMessage stays the single source of truth
      parsed.searchParams.delete("text")
      return parsed.toString().replace(/\?$/, "")
    } catch {
      return trimmed
    }
  }

  // Plain URL without scheme (e.g. wa.me/51997182458)
  if (/^(www\.)?(wa\.me|api\.whatsapp\.com)\//i.test(trimmed)) {
    return normalizeAllyWhatsAppBase(`https://${trimmed.replace(/^www\./i, "")}`)
  }

  // Raw phone digits (Peruvian 9-digit mobile -> prepend 51)
  const digits = trimmed.replace(/\D/g, "")
  if (!digits) return trimmed
  const fullPhone =
    digits.length === 9 && digits.startsWith("9") ? `51${digits}` : digits
  return `https://wa.me/${fullPhone}`
}

export function buildAllyWhatsAppHref(
  whatsappInput: string,
  message: string
): string {
  const baseUrl = normalizeAllyWhatsAppBase(whatsappInput)
  if (!baseUrl) return "https://wa.me/"

  const cleanMsg = message.trim()
  if (!cleanMsg) return baseUrl

  const separator = baseUrl.includes("?") ? "&" : "?"
  return `${baseUrl}${separator}text=${encodeURIComponent(cleanMsg)}`
}

export function buildAllySlug(name: string): string {
  const base = name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
  return base || `aliado-${Date.now()}`
}

export const DEFAULT_ALLY_PARTNERS: AllyPartner[] = [
  {
    id: "km-eventos",
    category: "Decoración",
    name: "KM Eventos",
    description:
      "Decoración temática personalizada, arcos orgánicos de globos y ambientación integral para fiestas.",
    ctaLabel: "WhatsApp KM Eventos",
    whatsappInput: "https://wa.me/51997182458?s=p",
    whatsappMessage:
      "Buen día, los contacto desde la web de Diamante Azul y quisiera información y cotización sobre su servicio de decoración para un evento.",
    accent: "pink",
    icon: "sparkles",
    sortOrder: 0,
  },
  {
    id: "carritos-snack",
    category: "Snacks y Catering",
    name: "Carritos Snack",
    description:
      "Estaciones y carritos de snacks dulces y salados preparados al instante para tus invitados.",
    ctaLabel: "WhatsApp Carritos Snack",
    whatsappInput: "https://wa.me/51944774290",
    whatsappMessage:
      "Buen día, los contacto desde la web de Diamante Azul y quisiera información y cotización sobre sus carritos snack para un evento.",
    accent: "sky",
    icon: "store",
    sortOrder: 1,
  },
  {
    id: "dolce-amore",
    category: "Snacks Corporativos",
    name: "Dolce & Amore",
    description:
      "Boxes, bocaditos y estaciones de snacks dulces y salados para eventos corporativos y celebraciones.",
    ctaLabel: "WhatsApp Dolce & Amore",
    whatsappInput: "https://wa.me/51973498986",
    whatsappMessage:
      "Buen día, los contacto desde la web de Diamante Azul y quisiera información y cotización sobre sus snacks corporativos para un evento.",
    accent: "peach",
    icon: "coffee",
    sortOrder: 2,
  },
  {
    id: "antisa-local",
    category: "Local de Eventos",
    name: "Antisa - Local de Eventos",
    description:
      "Espacio amplio, seguro y acondicionado para cumpleaños infantiles, reuniones familiares y eventos.",
    ctaLabel: "WhatsApp Antisa",
    whatsappInput: "https://wa.me/51987311691?s=t",
    whatsappMessage:
      "Buen día, los contacto desde la web de Diamante Azul y quisiera consultar disponibilidad e información de su local para un evento.",
    accent: "lavender",
    icon: "building",
    sortOrder: 3,
  },
]
