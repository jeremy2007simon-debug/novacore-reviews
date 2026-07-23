"use client";

import { Building2, Check, ChevronsUpDown, WifiOff } from "lucide-react";
import { useDashboard } from "@/components/layout/dashboard-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { mockLocations } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function LocationSwitcher({ collapsed }: { collapsed?: boolean }) {
  const { selectedLocationId, setSelectedLocationId } = useDashboard();
  const selected =
    mockLocations.find((location) => location.id === selectedLocationId) ??
    mockLocations[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            className={cn(
              "flex w-full items-center gap-2 rounded-lg border border-border bg-secondary/40 px-2.5 py-2 text-left text-sm transition-colors hover:bg-secondary",
              collapsed && "justify-center px-0",
            )}
          />
        }
      >
        <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary">
          <Building2 className="size-4" aria-hidden="true" />
        </span>
        {!collapsed && (
          <>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate font-medium text-foreground">
                {selected.name}
              </span>
              <span className="flex items-center gap-1 truncate text-xs text-muted-foreground">
                {selected.connectionStatus !== "connected" && (
                  <WifiOff className="size-3" aria-hidden="true" />
                )}
                {selected.connectionStatus === "connected"
                  ? "Conectado con Google"
                  : "Sin conexión con Google"}
              </span>
            </span>
            <ChevronsUpDown
              className="size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
          </>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        {mockLocations.map((location) => (
          <DropdownMenuItem
            key={location.id}
            onClick={() => setSelectedLocationId(location.id)}
            className="flex items-center justify-between gap-2"
          >
            <span className="flex min-w-0 flex-col">
              <span className="truncate">{location.name}</span>
              <span className="truncate text-xs text-muted-foreground">
                {location.address}
              </span>
            </span>
            {location.id === selectedLocationId && (
              <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
