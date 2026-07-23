/**
 * Modelo de datos de NovaCore Reviews.
 *
 * Estos tipos representan la futura estructura de la base de datos (Supabase).
 * En esta fase no hay conexión real: solo se usan para tipar los datos
 * simulados en `lib/mock-data.ts` y los componentes del dashboard.
 */

// ---------------------------------------------------------------------------
// Usuarios y roles
// ---------------------------------------------------------------------------

/** Roles previstos dentro de una empresa. La UI actual no impone permisos
 * todavía, pero el modelo ya distingue los tres roles. */
export type UserRole = "owner" | "admin" | "employee";

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  createdAt: string;
}

// ---------------------------------------------------------------------------
// Empresas y miembros
// ---------------------------------------------------------------------------

export type BusinessPlan = "free" | "starter" | "pro";

export type CommunicationTone =
  | "professional"
  | "friendly"
  | "formal"
  | "casual";

export interface Business {
  id: string;
  name: string;
  industry: string;
  logoUrl?: string;
  plan: BusinessPlan;
  tone: CommunicationTone;
  language: string;
  createdAt: string;
}

export interface BusinessMember {
  id: string;
  userId: string;
  businessId: string;
  role: UserRole;
}

// ---------------------------------------------------------------------------
// Locales
// ---------------------------------------------------------------------------

export type LocationConnectionStatus =
  | "connected"
  | "disconnected"
  | "pending"
  | "error";

export interface BusinessLocation {
  id: string;
  businessId: string;
  name: string;
  address: string;
  googleLocationId?: string;
  googlePlaceId?: string;
  connectionStatus: LocationConnectionStatus;
}

// ---------------------------------------------------------------------------
// Reseñas
// ---------------------------------------------------------------------------

export type ReviewPlatform = "google";

export type ReviewStatus = "pending" | "draft" | "answered" | "ignored";

export type ReviewSentiment = "positive" | "neutral" | "negative";

export type ReviewCategory =
  | "service"
  | "food"
  | "cleanliness"
  | "price"
  | "ambiance"
  | "other";

export interface Review {
  id: string;
  locationId: string;
  platform: ReviewPlatform;
  externalId: string;
  authorName: string;
  authorAvatarUrl?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  publishedAt: string;
  status: ReviewStatus;
  response?: string;
  respondedAt?: string;
  sentiment: ReviewSentiment;
  category: ReviewCategory;
}

// ---------------------------------------------------------------------------
// Alertas
// ---------------------------------------------------------------------------

export type AlertType =
  | "negative_review"
  | "rating_drop"
  | "keyword_mention"
  | "no_response";

export type AlertSeverity = "info" | "warning" | "critical";

export interface Alert {
  id: string;
  businessId: string;
  type: AlertType;
  active: boolean;
  title: string;
  message: string;
  severity: AlertSeverity;
  createdAt: string;
}

// ---------------------------------------------------------------------------
// Solicitudes de reseña
// ---------------------------------------------------------------------------

export type ReviewRequestChannel = "email" | "sms" | "whatsapp" | "qr" | "link";

export type ReviewRequestStatus =
  | "pending"
  | "sent"
  | "opened"
  | "completed"
  | "failed";

export interface ReviewRequest {
  id: string;
  businessId: string;
  locationId: string;
  channel: ReviewRequestChannel;
  recipient: string;
  status: ReviewRequestStatus;
  sentAt: string;
}

// ---------------------------------------------------------------------------
// Datos derivados para el dashboard (no persistidos, se calculan)
// ---------------------------------------------------------------------------

export type TimePeriod = "7d" | "30d" | "90d" | "12m";

export interface DashboardMetrics {
  averageRating: number;
  averageRatingChange: number;
  totalReviews: number;
  newReviewsThisMonth: number;
  pendingResponses: number;
}

export interface RatingTrendPoint {
  month: string;
  averageRating: number;
}

export interface RatingDistributionEntry {
  stars: 1 | 2 | 3 | 4 | 5;
  count: number;
}

export interface AIRecommendation {
  id: string;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
}
