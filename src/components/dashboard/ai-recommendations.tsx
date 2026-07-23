import { Lightbulb } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/states/empty-state";
import type { AIRecommendation } from "@/lib/types";

const priorityLabel: Record<AIRecommendation["priority"], string> = {
  high: "Prioridad alta",
  medium: "Prioridad media",
  low: "Prioridad baja",
};

const priorityVariant: Record<AIRecommendation["priority"], "default" | "secondary" | "outline"> = {
  high: "default",
  medium: "secondary",
  low: "outline",
};

export function AIRecommendations({
  recommendations,
}: {
  recommendations: AIRecommendation[];
}) {
  if (recommendations.length === 0) {
    return (
      <EmptyState
        icon={Lightbulb}
        title="Sin recomendaciones por ahora"
        description="Cuando tengamos suficientes datos, te sugeriremos acciones para mejorar tu reputación."
      />
    );
  }

  return (
    <ul className="flex flex-col gap-2.5">
      {recommendations.map((recommendation) => (
        <li
          key={recommendation.id}
          className="flex items-start gap-3 rounded-xl border border-border bg-card p-3.5"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Lightbulb className="size-4" aria-hidden="true" />
          </span>
          <div className="flex min-w-0 flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-medium text-foreground">
                {recommendation.title}
              </p>
              <Badge variant={priorityVariant[recommendation.priority]}>
                {priorityLabel[recommendation.priority]}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              {recommendation.description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
