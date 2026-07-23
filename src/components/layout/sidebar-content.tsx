"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronsLeft, ChevronsRight, Sparkles } from "lucide-react";
import { useDashboard } from "@/components/layout/dashboard-context";
import { LocationSwitcher } from "@/components/layout/location-switcher";
import { UserMenu } from "@/components/layout/user-menu";
import { Button } from "@/components/ui/button";
import { navItems } from "@/lib/nav-items";
import { cn } from "@/lib/utils";

interface SidebarContentProps {
  collapsed?: boolean;
  onNavigate?: () => void;
  showCollapseToggle?: boolean;
}

export function SidebarContent({
  collapsed = false,
  onNavigate,
  showCollapseToggle = true,
}: SidebarContentProps) {
  const pathname = usePathname();
  const { sidebarCollapsed, setSidebarCollapsed } = useDashboard();

  return (
    <div className="flex h-full flex-col gap-4 p-3">
      <div
        className={cn(
          "flex items-center gap-2 px-1.5 py-1",
          collapsed && "justify-center px-0",
        )}
      >
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Sparkles className="size-4" aria-hidden="true" />
        </span>
        {!collapsed && (
          <span className="min-w-0 truncate text-sm font-semibold tracking-tight text-foreground">
            NovaCore <span className="text-primary">Reviews</span>
          </span>
        )}
      </div>

      <nav className="flex flex-1 flex-col gap-1" aria-label="Navegación principal">
        {navItems.map((item) => {
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                isActive && "bg-primary/15 text-primary hover:bg-primary/15 hover:text-primary",
                collapsed && "justify-center px-0",
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="flex flex-col gap-2 border-t border-border pt-3">
        <LocationSwitcher collapsed={collapsed} />
        <UserMenu collapsed={collapsed} />
        {showCollapseToggle && (
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              "mt-1 justify-start gap-2 text-muted-foreground",
              collapsed && "justify-center",
            )}
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            aria-label={
              sidebarCollapsed ? "Expandir barra lateral" : "Contraer barra lateral"
            }
          >
            {sidebarCollapsed ? (
              <ChevronsRight className="size-4" aria-hidden="true" />
            ) : (
              <ChevronsLeft className="size-4" aria-hidden="true" />
            )}
            {!collapsed && <span>Contraer</span>}
          </Button>
        )}
      </div>
    </div>
  );
}
