import {
  Accessibility,
  Baby,
  BellRing,
  BriefcaseBusiness,
  CircleParking,
  Coffee,
  CookingPot,
  CigaretteOff,
  Dumbbell,
  Flower2,
  HeartHandshake,
  PawPrint,
  Plane,
  Shirt,
  Utensils,
  Waves,
  Wifi,
  Wind,
  Wine,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  Flower2,
  Waves,
  Dumbbell,
  Utensils,
  Wine,
  Coffee,
  BellRing,
  Wifi,
  CircleParking,
  Shirt,
  BriefcaseBusiness,
  Plane,
  Wind,
  CookingPot,
  Accessibility,
  PawPrint,
  Baby,
  CigaretteOff,
  HeartHandshake,
}

export function AmenityIcon({ name, className }: { name: string; className?: string }) {
  const Icon = iconMap[name] ?? Flower2
  return <Icon className={className} aria-hidden="true" />
}
