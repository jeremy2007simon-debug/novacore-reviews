"use client";

import { useState } from "react";
import { Link2, ShieldCheck } from "lucide-react";
import { useDashboard, type DemoState } from "@/components/layout/dashboard-context";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockLocations, mockUser } from "@/lib/mock-data";
import type { TimePeriod } from "@/lib/types";

const periodLabels: Record<TimePeriod, string> = {
  "7d": "Últimos 7 días",
  "30d": "Últimos 30 días",
  "90d": "Últimos 90 días",
  "12m": "Últimos 12 meses",
};

const demoStateLabels: Record<DemoState, string> = {
  normal: "Normal",
  loading: "Cargando",
  empty: "Vacío",
  error: "Error",
};

function getFirstName(fullName: string) {
  return fullName.split(" ")[0];
}

export function OverviewHeader() {
  const { selectedLocationId, period, setPeriod, demoState, setDemoState } =
    useDashboard();
  const [connectNotice, setConnectNotice] = useState(false);

  const selectedLocation =
    mockLocations.find((location) => location.id === selectedLocationId) ??
    mockLocations[0];
  const isConnected = selectedLocation.connectionStatus === "connected";

  function handleConnectClick() {
    setConnectNotice(true);
    window.setTimeout(() => setConnectNotice(false), 3000);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Hola, {getFirstName(mockUser.name)}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {selectedLocation.name}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Select value={period} onValueChange={(value) => setPeriod(value as TimePeriod)}>
            <SelectTrigger size="sm" className="w-40">
              <SelectValue>
                {(value: TimePeriod) => periodLabels[value]}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {Object.entries(periodLabels).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {isConnected ? (
            <Badge variant="secondary" className="h-7 gap-1 px-2.5">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              Conectado con Google
            </Badge>
          ) : (
            <div className="relative">
              <Button size="sm" onClick={handleConnectClick}>
                <Link2 className="size-3.5" aria-hidden="true" />
                Conectar Google
              </Button>
              {connectNotice && (
                <div className="absolute top-full right-0 z-10 mt-2 w-56 rounded-lg border border-border bg-popover p-2.5 text-xs text-muted-foreground shadow-md">
                  La conexión real con Google Business Profile estará disponible en una próxima fase.
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 self-start rounded-lg border border-dashed border-border bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
        <span className="font-medium text-foreground">Vista previa de estado:</span>
        <Select value={demoState} onValueChange={(value) => setDemoState(value as DemoState)}>
          <SelectTrigger size="sm" className="h-6 w-32 border-none bg-transparent px-1.5">
            <SelectValue>
              {(value: DemoState) => demoStateLabels[value]}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {Object.entries(demoStateLabels).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="hidden sm:inline">
          (control de demostración de esta fase, se retirará al conectar datos reales)
        </span>
      </div>
    </div>
  );
}
