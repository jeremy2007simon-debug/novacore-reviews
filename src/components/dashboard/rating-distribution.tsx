import { Star } from "lucide-react";
import type { RatingDistributionEntry } from "@/lib/types";

export function RatingDistribution({
  data,
}: {
  data: RatingDistributionEntry[];
}) {
  const total = data.reduce((sum, entry) => sum + entry.count, 0);
  const sorted = [...data].sort((a, b) => b.stars - a.stars);

  return (
    <div className="flex flex-col gap-2.5">
      {sorted.map((entry) => {
        const percentage = total > 0 ? Math.round((entry.count / total) * 100) : 0;
        return (
          <div key={entry.stars} className="flex items-center gap-3 text-sm">
            <span className="flex w-10 shrink-0 items-center gap-1 text-muted-foreground">
              {entry.stars}
              <Star className="size-3.5 fill-current text-primary" aria-hidden="true" />
            </span>
            <div
              className="h-2 flex-1 overflow-hidden rounded-full bg-muted"
              role="progressbar"
              aria-valuenow={percentage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${entry.stars} estrellas: ${entry.count} reseñas`}
            >
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${percentage}%` }}
              />
            </div>
            <span className="w-10 shrink-0 text-right text-xs text-muted-foreground">
              {entry.count}
            </span>
          </div>
        );
      })}
    </div>
  );
}
