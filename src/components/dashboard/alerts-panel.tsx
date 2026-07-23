import { AlertTriangle, Bell, Info } from "lucide-react";
import { EmptyState } from "@/components/states/empty-state";
import type { Alert } from "@/lib/types";
import { cn } from "@/lib/utils";

const severityStyles: Record<Alert["severity"], string> = {
  critical: "bg-destructive/10 text-destructive",
  warning: "bg-primary/10 text-primary",
  info: "bg-secondary text-secondary-foreground",
};

const severityIcon: Record<Alert["severity"], typeof AlertTriangle> = {
  critical: AlertTriangle,
  warning: AlertTriangle,
  info: Info,
};

function formatRelativeDate(iso: string) {
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function AlertsPanel({ alerts }: { alerts: Alert[] }) {
  if (alerts.length === 0) {
    return (
      <EmptyState
        icon={Bell}
        title="No hay alertas recientes"
        description="Te avisaremos aquí en cuanto detectemos algo que necesite tu atención."
      />
    );
  }

  return (
    <ul className="flex flex-col gap-2.5">
      {alerts.map((alert) => {
        const Icon = severityIcon[alert.severity];
        return (
          <li
            key={alert.id}
            className="flex items-start gap-3 rounded-xl border border-border bg-card p-3.5"
          >
            <span
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-lg",
                severityStyles[alert.severity],
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
            </span>
            <div className="flex min-w-0 flex-col gap-0.5">
              <p className="text-sm font-medium text-foreground">{alert.title}</p>
              <p className="text-sm text-muted-foreground">{alert.message}</p>
              <span className="text-xs text-muted-foreground">
                {formatRelativeDate(alert.createdAt)}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
