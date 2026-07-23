"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { mockLocations } from "@/lib/mock-data";
import type { TimePeriod } from "@/lib/types";

/**
 * Modo de vista previa usado solo en esta fase para poder demostrar
 * visualmente los estados de interfaz (carga, vacío, error, sin conexión)
 * sin tener todavía un backend real. Se elimina cuando se conecte Supabase.
 */
export type DemoState = "normal" | "loading" | "empty" | "error";

interface DashboardContextValue {
  selectedLocationId: string;
  setSelectedLocationId: (id: string) => void;
  period: TimePeriod;
  setPeriod: (period: TimePeriod) => void;
  demoState: DemoState;
  setDemoState: (state: DemoState) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
}

const DashboardContext = createContext<DashboardContextValue | null>(null);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [selectedLocationId, setSelectedLocationId] = useState(
    mockLocations[0].id,
  );
  const [period, setPeriod] = useState<TimePeriod>("30d");
  const [demoState, setDemoState] = useState<DemoState>("normal");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const value = useMemo(
    () => ({
      selectedLocationId,
      setSelectedLocationId,
      period,
      setPeriod,
      demoState,
      setDemoState,
      sidebarCollapsed,
      setSidebarCollapsed,
    }),
    [selectedLocationId, period, demoState, sidebarCollapsed],
  );

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) {
    throw new Error("useDashboard debe usarse dentro de DashboardProvider");
  }
  return ctx;
}
