"use client";

import { useState } from "react";
import { CheckCircle2, Info, RefreshCw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { generateMockReviewResponse } from "@/lib/mock-ai";
import type { Review } from "@/lib/types";

interface ReviewResponseModalProps {
  review: Review | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaveDraft: (reviewId: string, text: string) => void;
  onApprove: (reviewId: string, text: string) => void;
}

interface ReviewResponseFormProps {
  review: Review;
  onOpenChange: (open: boolean) => void;
  onSaveDraft: (reviewId: string, text: string) => void;
  onApprove: (reviewId: string, text: string) => void;
}

/** Se remonta (vía `key`) cada vez que el modal se abre para una reseña,
 * así el estado inicial siempre parte de una respuesta recién generada. */
function ReviewResponseForm({
  review,
  onOpenChange,
  onSaveDraft,
  onApprove,
}: ReviewResponseFormProps) {
  const [responseText, setResponseText] = useState(
    () => review.response ?? generateMockReviewResponse(review, 0),
  );
  const [variant, setVariant] = useState(0);
  const [isRegenerating, setIsRegenerating] = useState(false);

  function handleRegenerate() {
    setIsRegenerating(true);
    const nextVariant = variant + 1;
    window.setTimeout(() => {
      setResponseText(generateMockReviewResponse(review, nextVariant));
      setVariant(nextVariant);
      setIsRegenerating(false);
    }, 500);
  }

  return (
    <DialogContent className="sm:max-w-lg">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <Sparkles className="size-4 text-primary" aria-hidden="true" />
          Generar respuesta con IA
        </DialogTitle>
        <DialogDescription>
          Respuesta sugerida para la reseña de {review.authorName}. Puedes
          editarla antes de guardarla.
        </DialogDescription>
      </DialogHeader>

      <div className="rounded-lg bg-muted/60 p-3 text-sm text-muted-foreground">
        &ldquo;{review.comment}&rdquo;
      </div>

      <div className="flex flex-col gap-2">
        <Textarea
          value={responseText}
          onChange={(event) => setResponseText(event.target.value)}
          rows={5}
          disabled={isRegenerating}
          aria-label="Respuesta generada por IA"
          className="resize-none"
        />
        <Button
          variant="outline"
          size="sm"
          className="self-start"
          onClick={handleRegenerate}
          disabled={isRegenerating}
        >
          <RefreshCw
            className={isRegenerating ? "size-3.5 animate-spin" : "size-3.5"}
            aria-hidden="true"
          />
          Regenerar
        </Button>
      </div>

      <div className="flex items-start gap-2 rounded-lg border border-border bg-secondary/40 p-3 text-xs text-muted-foreground">
        <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
        Esta respuesta todavía no se publica en Google. Guárdala como borrador
        o apruébala para continuar en una próxima fase.
      </div>

      <DialogFooter>
        <Button
          variant="outline"
          onClick={() => {
            onSaveDraft(review.id, responseText);
            onOpenChange(false);
          }}
        >
          Guardar como borrador
        </Button>
        <Button
          onClick={() => {
            onApprove(review.id, responseText);
            onOpenChange(false);
          }}
        >
          <CheckCircle2 className="size-4" aria-hidden="true" />
          Marcar como aprobada
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}

export function ReviewResponseModal({
  review,
  open,
  onOpenChange,
  onSaveDraft,
  onApprove,
}: ReviewResponseModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {review && (
        <ReviewResponseForm
          key={`${review.id}-${open}`}
          review={review}
          onOpenChange={onOpenChange}
          onSaveDraft={onSaveDraft}
          onApprove={onApprove}
        />
      )}
    </Dialog>
  );
}
