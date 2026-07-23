"use client";

import { useState } from "react";
import { Sparkles, Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Review } from "@/lib/types";
import { cn } from "@/lib/utils";

const statusLabel: Record<Review["status"], string> = {
  pending: "Pendiente de respuesta",
  draft: "Respuesta en borrador",
  answered: "Respondida",
  ignored: "Ignorada",
};

const statusVariant: Record<Review["status"], "default" | "secondary" | "outline"> = {
  pending: "outline",
  draft: "secondary",
  answered: "secondary",
  ignored: "outline",
};

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={cn(
            "size-3.5",
            star <= rating ? "fill-primary text-primary" : "text-muted-foreground/30",
          )}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

interface ReviewCardProps {
  review: Review;
  onGenerateResponse: (review: Review) => void;
}

export function ReviewCard({ review, onGenerateResponse }: ReviewCardProps) {
  const [detailOpen, setDetailOpen] = useState(false);

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <Avatar>
            <AvatarFallback className="bg-primary/15 text-xs font-medium text-primary">
              {getInitials(review.authorName)}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-medium text-foreground">
              {review.authorName}
            </span>
            <div className="flex items-center gap-2">
              <StarRow rating={review.rating} />
              <span className="text-xs text-muted-foreground">
                {formatDate(review.publishedAt)}
              </span>
            </div>
          </div>
        </div>
        <Badge variant={statusVariant[review.status]} className="shrink-0">
          {statusLabel[review.status]}
        </Badge>
      </div>

      <p className="text-sm leading-relaxed text-foreground/90">{review.comment}</p>

      {review.response && (
        <div className="rounded-lg bg-muted/60 p-3 text-sm text-muted-foreground">
          <p className="mb-1 text-xs font-medium text-foreground">
            Tu respuesta{review.status === "draft" ? " (borrador)" : ""}
          </p>
          {review.response}
        </div>
      )}

      <div className="flex flex-wrap gap-2 pt-1">
        <Button size="sm" onClick={() => onGenerateResponse(review)}>
          <Sparkles className="size-3.5" aria-hidden="true" />
          Generar respuesta
        </Button>
        <Button size="sm" variant="outline" onClick={() => setDetailOpen(true)}>
          Ver detalle
        </Button>
      </div>

      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Detalle de la reseña</DialogTitle>
            <DialogDescription>
              {review.authorName} · {formatDate(review.publishedAt)}
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-3 text-sm">
            <StarRow rating={review.rating} />
            <p className="leading-relaxed text-foreground/90">{review.comment}</p>
            <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
              <Badge variant="outline">Plataforma: Google</Badge>
              <Badge variant="outline">Categoría: {review.category}</Badge>
              <Badge variant="outline">Sentimiento: {review.sentiment}</Badge>
              <Badge variant={statusVariant[review.status]}>
                {statusLabel[review.status]}
              </Badge>
            </div>
            {review.response && (
              <div className="rounded-lg bg-muted/60 p-3 text-muted-foreground">
                <p className="mb-1 text-xs font-medium text-foreground">
                  Respuesta{review.respondedAt ? ` · ${formatDate(review.respondedAt)}` : ""}
                </p>
                {review.response}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
