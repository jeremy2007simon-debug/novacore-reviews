import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Bell,
  Building2,
  LayoutDashboard,
  Plug,
  QrCode,
  Settings,
  Star,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const navItems: NavItem[] = [
  { href: "/", label: "Resumen", icon: LayoutDashboard },
  { href: "/reviews", label: "Reseñas", icon: Star },
  { href: "/analytics", label: "Analítica", icon: BarChart3 },
  { href: "/request-reviews", label: "Solicitar reseñas", icon: QrCode },
  { href: "/alerts", label: "Alertas", icon: Bell },
  { href: "/locations", label: "Locales", icon: Building2 },
  { href: "/integrations", label: "Integraciones", icon: Plug },
  { href: "/settings", label: "Configuración", icon: Settings },
];
