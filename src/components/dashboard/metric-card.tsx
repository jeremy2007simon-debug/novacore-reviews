import type { LucideIcon } from "lucide-react";
import { Minus, TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  change?: number;
  changeLabel?: string;
}

export function MetricCard({
  label,
  value,
  icon: Icon,
  change,
  changeLabel = "vs. periodo anterior",
}: MetricCardProps) {
  const trend = change === undefined || change === 0 ? "neutral" : change > 0 ? "up" : "down";

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="size-4" aria-hidden="true" />
        </span>
      </div>
      <span className="text-2xl font-semibold tracking-tight text-foreground">
        {value}
      </span>
      {change !== undefined && (
        <div className="flex items-center gap-1 text-xs">
          <span
            className={cn(
              "flex items-center gap-0.5 font-medium",
              trend === "up" && "text-emerald-500",
              trend === "down" && "text-destructive",
              trend === "neutral" && "text-muted-foreground",
            )}
          >
            {trend === "up" && <TrendingUp className="size-3.5" aria-hidden="true" />}
            {trend === "down" && <TrendingDown className="size-3.5" aria-hidden="true" />}
            {trend === "neutral" && <Minus className="size-3.5" aria-hidden="true" />}
            {change > 0 ? "+" : ""}
            {change}%
          </span>
          <span className="text-muted-foreground">{changeLabel}</span>
        </div>
      )}
    </div>
  );
}
