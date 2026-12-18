"use client"

import {
  Building2,
  Cake,
  Camera,
  Coffee,
  Gift,
  Heart,
  Music,
  Sparkles,
  Store,
  Utensils,
} from "lucide-react"
import type { AllyIconName } from "@/data/allies"

const ALLY_ICON_MAP = {
  sparkles: Sparkles,
  store: Store,
  coffee: Coffee,
  building: Building2,
  gift: Gift,
  utensils: Utensils,
  camera: Camera,
  music: Music,
  cake: Cake,
  heart: Heart,
} as const

export function AllyIcon({
  name,
  size = 21,
  strokeWidth = 1.85,
}: {
  name: AllyIconName
  size?: number
  strokeWidth?: number
}) {
  const IconComponent = ALLY_ICON_MAP[name] ?? Sparkles
  return (
    <IconComponent
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden="true"
    />
  )
}
