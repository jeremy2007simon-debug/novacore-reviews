import { Skeleton } from "@/components/ui/skeleton";

export function MetricCardSkeleton() {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-7 w-16" />
      <Skeleton className="h-3 w-20" />
    </div>
  );
}

export function ChartSkeleton({ className }: { className?: string }) {
  return (
    <div className={`flex items-end gap-2 ${className ?? "h-64"}`}>
      {[40, 65, 50, 80, 60, 90].map((height, index) => (
        <Skeleton
          key={index}
          className="flex-1 rounded-md"
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  );
}

export function ListRowSkeleton() {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
      <Skeleton className="size-10 shrink-0 rounded-full" />
      <div className="flex w-full flex-col gap-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-3/4" />
      </div>
    </div>
  );
}

export function ListSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: rows }).map((_, index) => (
        <ListRowSkeleton key={index} />
      ))}
    </div>
  );
}
