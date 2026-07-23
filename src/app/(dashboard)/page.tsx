"use client";

import { useMemo, useState } from "react";
import {
  Bell,
  CalendarPlus,
  Clock,
  Lightbulb,
  MessagesSquare,
  Star,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { useDashboard } from "@/components/layout/dashboard-context";
import { OverviewHeader } from "@/components/dashboard/overview-header";
import { MetricCard } from "@/components/dashboard/metric-card";
import { RatingChart } from "@/components/dashboard/rating-chart";
import { RatingDistribution } from "@/components/dashboard/rating-distribution";
import { ReviewCard } from "@/components/dashboard/review-card";
import { ReviewResponseModal } from "@/components/dashboard/review-response-modal";
import { AlertsPanel } from "@/components/dashboard/alerts-panel";
import { AIRecommendations } from "@/components/dashboard/ai-recommendations";
import { EmptyState } from "@/components/states/empty-state";
import { ErrorState } from "@/components/states/error-state";
import { GoogleDisconnectedState } from "@/components/states/google-disconnected-state";
import {
  ChartSkeleton,
  ListSkeleton,
  MetricCardSkeleton,
} from "@/components/states/loading-skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  mockAIRecommendations,
  mockAlerts,
  mockDashboardMetrics,
  mockLocations,
  mockRatingDistribution,
  mockRatingTrend,
  mockReviews,
} from "@/lib/mock-data";
import type { Review } from "@/lib/types";

export default function OverviewPage() {
  const { selectedLocationId, demoState, setDemoState } = useDashboard();
  const [reviews, setReviews] = useState<Review[]>(mockReviews);
  const [modalReview, setModalReview] = useState<Review | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const selectedLocation =
    mockLocations.find((location) => location.id === selectedLocationId) ??
    mockLocations[0];

  const locationReviews = useMemo(
    () => reviews.filter((review) => review.locationId === selectedLocation.id),
    [reviews, selectedLocation.id],
  );

  function handleGenerateResponse(review: Review) {
    setModalReview(review);
    setModalOpen(true);
  }

  function handleSaveDraft(reviewId: string, text: string) {
    setReviews((prev) =>
      prev.map((review) =>
        review.id === reviewId
          ? { ...review, status: "draft", response: text }
          : review,
      ),
    );
  }

  function handleApprove(reviewId: string, text: string) {
    setReviews((prev) =>
      prev.map((review) =>
        review.id === reviewId
          ? {
              ...review,
              status: "answered",
              response: text,
              respondedAt: new Date().toISOString(),
            }
          : review,
      ),
    );
  }

  if (selectedLocation.connectionStatus !== "connected") {
    return (
      <div className="flex flex-col gap-6">
        <OverviewHeader />
        <GoogleDisconnectedState locationName={selectedLocation.name} />
      </div>
    );
  }

  if (demoState === "error") {
    return (
      <div className="flex flex-col gap-6">
        <OverviewHeader />
        <ErrorState
          className="min-h-[50vh]"
          onRetry={() => setDemoState("normal")}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <OverviewHeader />

      {demoState === "loading" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <MetricCardSkeleton key={index} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <MetricCard
            label="Valoración media"
            value={demoState === "empty" ? "—" : mockDashboardMetrics.averageRating.toFixed(1)}
            icon={Star}
          />
          <MetricCard
            label="Total de reseñas"
            value={String(demoState === "empty" ? 0 : mockDashboardMetrics.totalReviews)}
            icon={MessagesSquare}
          />
          <MetricCard
            label="Nuevas este mes"
            value={String(demoState === "empty" ? 0 : mockDashboardMetrics.newReviewsThisMonth)}
            icon={CalendarPlus}
          />
          <MetricCard
            label="Pendientes de respuesta"
            value={String(demoState === "empty" ? 0 : mockDashboardMetrics.pendingResponses)}
            icon={Clock}
          />
          <MetricCard
            label="Variación vs. periodo anterior"
            value={demoState === "empty" ? "—" : `${mockDashboardMetrics.averageRatingChange}%`}
            icon={mockDashboardMetrics.averageRatingChange < 0 ? TrendingDown : TrendingUp}
          />
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Evolución de la valoración media</CardTitle>
          </CardHeader>
          <CardContent>
            {demoState === "loading" ? (
              <ChartSkeleton />
            ) : demoState === "empty" ? (
              <EmptyState
                title="Todavía no hay suficientes datos"
                description="En cuanto lleguen reseñas de este local, verás aquí la evolución de tu valoración media."
              />
            ) : (
              <RatingChart data={mockRatingTrend} />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Distribución por estrellas</CardTitle>
          </CardHeader>
          <CardContent>
            {demoState === "loading" ? (
              <ChartSkeleton className="h-48" />
            ) : demoState === "empty" ? (
              <EmptyState
                title="Sin reseñas todavía"
                description="Las valoraciones aparecerán aquí en cuanto recibas tus primeras reseñas."
              />
            ) : (
              <RatingDistribution data={mockRatingDistribution} />
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Últimas reseñas</CardTitle>
        </CardHeader>
        <CardContent>
          {demoState === "loading" ? (
            <ListSkeleton rows={3} />
          ) : demoState === "empty" || locationReviews.length === 0 ? (
            <EmptyState
              title="Todavía no hay reseñas en este local"
              description="En cuanto tus clientes empiecen a dejar reseñas en Google, aparecerán aquí."
            />
          ) : (
            <div className="flex flex-col gap-3">
              {locationReviews.slice(0, 5).map((review) => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  onGenerateResponse={handleGenerateResponse}
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="size-4 text-primary" aria-hidden="true" />
              Alertas recientes
            </CardTitle>
          </CardHeader>
          <CardContent>
            {demoState === "loading" ? (
              <ListSkeleton rows={2} />
            ) : (
              <AlertsPanel alerts={demoState === "empty" ? [] : mockAlerts} />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="size-4 text-primary" aria-hidden="true" />
              Recomendaciones de IA
            </CardTitle>
          </CardHeader>
          <CardContent>
            {demoState === "loading" ? (
              <ListSkeleton rows={2} />
            ) : (
              <AIRecommendations
                recommendations={demoState === "empty" ? [] : mockAIRecommendations}
              />
            )}
          </CardContent>
        </Card>
      </div>

      <ReviewResponseModal
        review={modalReview}
        open={modalOpen}
        onOpenChange={setModalOpen}
        onSaveDraft={handleSaveDraft}
        onApprove={handleApprove}
      />
    </div>
  );
}
