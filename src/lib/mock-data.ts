/**
 * Datos simulados para la Fase 1 de NovaCore Reviews.
 *
 * Todo lo de este archivo es ficticio y sirve únicamente para construir la
 * interfaz. Cuando se conecte Supabase y Google Business Profile, este
 * archivo dejará de usarse y los datos vendrán de la base de datos real.
 */

import type {
  Alert,
  AIRecommendation,
  Business,
  BusinessLocation,
  BusinessMember,
  DashboardMetrics,
  RatingDistributionEntry,
  RatingTrendPoint,
  Review,
  ReviewRequest,
  User,
} from "./types";

export const mockUser: User = {
  id: "user_1",
  name: "Jeremy Simón",
  email: "jeremy2007simon@gmail.com",
  createdAt: "2025-11-02T09:00:00.000Z",
};

export const mockBusiness: Business = {
  id: "biz_1",
  name: "Casa Bruno",
  industry: "Restauración",
  plan: "pro",
  tone: "friendly",
  language: "es",
  createdAt: "2025-11-02T09:00:00.000Z",
};

export const mockBusinessMembers: BusinessMember[] = [
  { id: "member_1", userId: "user_1", businessId: "biz_1", role: "owner" },
];

export const mockLocations: BusinessLocation[] = [
  {
    id: "loc_1",
    businessId: "biz_1",
    name: "Casa Bruno · Centro",
    address: "Calle Mayor 14, Madrid",
    googleLocationId: "locations/12345",
    googlePlaceId: "ChIJa1b2c3d4",
    connectionStatus: "connected",
  },
  {
    id: "loc_2",
    businessId: "biz_1",
    name: "Casa Bruno · Puerto",
    address: "Paseo Marítimo 8, Málaga",
    connectionStatus: "disconnected",
  },
];

export const mockReviews: Review[] = [
  {
    id: "rev_1",
    locationId: "loc_1",
    platform: "google",
    externalId: "g_review_1",
    authorName: "Laura Gómez",
    rating: 5,
    comment:
      "La mejor paella que he probado en Madrid. El servicio fue rápido y muy amable, sin duda volveremos pronto.",
    publishedAt: "2026-07-21T18:32:00.000Z",
    status: "pending",
    sentiment: "positive",
    category: "food",
  },
  {
    id: "rev_2",
    locationId: "loc_1",
    platform: "google",
    externalId: "g_review_2",
    authorName: "Marcos Iglesias",
    rating: 1,
    comment:
      "Llevamos más de 40 minutos esperando el plato principal y encima llegó frío. Muy decepcionante para el precio que cobran.",
    publishedAt: "2026-07-20T21:10:00.000Z",
    status: "pending",
    sentiment: "negative",
    category: "service",
  },
  {
    id: "rev_3",
    locationId: "loc_1",
    platform: "google",
    externalId: "g_review_3",
    authorName: "Ana Belén Ruiz",
    rating: 4,
    comment:
      "Muy buen ambiente y trato cercano. El postre de chocolate estaba espectacular, aunque el local estaba algo ruidoso.",
    publishedAt: "2026-07-18T13:05:00.000Z",
    status: "answered",
    response:
      "¡Muchas gracias, Ana! Nos alegra muchísimo que disfrutaras del postre. Tomamos nota sobre el ruido para mejorar la experiencia. ¡Te esperamos pronto!",
    respondedAt: "2026-07-18T20:00:00.000Z",
    sentiment: "positive",
    category: "ambiance",
  },
  {
    id: "rev_4",
    locationId: "loc_1",
    platform: "google",
    externalId: "g_review_4",
    authorName: "Diego Fernández",
    rating: 2,
    comment:
      "La comida estaba correcta pero el servicio fue muy lento, tardaron demasiado en tomarnos nota y en traer la cuenta.",
    publishedAt: "2026-07-16T20:45:00.000Z",
    status: "draft",
    response:
      "Hola Diego, gracias por tu comentario. Sentimos mucho la espera; estamos reforzando el equipo de sala para agilizar el servicio. Esperamos darte una mejor experiencia la próxima vez.",
    sentiment: "negative",
    category: "service",
  },
  {
    id: "rev_5",
    locationId: "loc_2",
    platform: "google",
    externalId: "g_review_5",
    authorName: "Carla Ortiz",
    rating: 5,
    comment:
      "Vistas espectaculares al puerto y un pescado fresquísimo. El camarero nos recomendó el vino perfecto para el menú.",
    publishedAt: "2026-07-15T19:20:00.000Z",
    status: "answered",
    response:
      "¡Gracias, Carla! Nos encanta que disfrutaras de las vistas y del maridaje. ¡Un placer teneros en Casa Bruno Puerto!",
    respondedAt: "2026-07-16T09:12:00.000Z",
    sentiment: "positive",
    category: "food",
  },
  {
    id: "rev_6",
    locationId: "loc_1",
    platform: "google",
    externalId: "g_review_6",
    authorName: "Javier Molina",
    rating: 3,
    comment:
      "La comida bien, pero de nuevo el servicio fue lento. Es la segunda vez que nos pasa y empieza a preocuparnos.",
    publishedAt: "2026-07-12T21:00:00.000Z",
    status: "pending",
    sentiment: "neutral",
    category: "service",
  },
  {
    id: "rev_7",
    locationId: "loc_2",
    platform: "google",
    externalId: "g_review_7",
    authorName: "Sofía Navarro",
    rating: 4,
    comment:
      "Muy buena relación calidad-precio. El local estaba impecable de limpieza y el trato del personal, excelente.",
    publishedAt: "2026-07-09T12:40:00.000Z",
    status: "answered",
    response:
      "¡Gracias por tu visita, Sofía! Nos alegra saber que todo estuvo a la altura. ¡Hasta pronto!",
    respondedAt: "2026-07-09T17:30:00.000Z",
    sentiment: "positive",
    category: "cleanliness",
  },
  {
    id: "rev_8",
    locationId: "loc_1",
    platform: "google",
    externalId: "g_review_8",
    authorName: "Pedro Salas",
    rating: 1,
    comment:
      "Encontramos el baño bastante sucio y tardaron mucho en atendernos. No creo que volvamos.",
    publishedAt: "2026-07-05T22:15:00.000Z",
    status: "pending",
    sentiment: "negative",
    category: "cleanliness",
  },
];

export const mockAlerts: Alert[] = [
  {
    id: "alert_1",
    businessId: "biz_1",
    type: "negative_review",
    active: true,
    title: "Nueva reseña de 1 estrella",
    message:
      "Pedro Salas dejó una reseña de 1 estrella en Casa Bruno · Centro sobre limpieza y tiempos de espera.",
    severity: "critical",
    createdAt: "2026-07-05T22:20:00.000Z",
  },
  {
    id: "alert_2",
    businessId: "biz_1",
    type: "rating_drop",
    active: true,
    title: "Descenso en la valoración media",
    message:
      "La valoración media de Casa Bruno · Centro ha bajado un 4% respecto al mes anterior.",
    severity: "warning",
    createdAt: "2026-07-19T08:00:00.000Z",
  },
  {
    id: "alert_3",
    businessId: "biz_1",
    type: "keyword_mention",
    active: true,
    title: "Varias menciones a la lentitud del servicio",
    message:
      "3 reseñas recientes mencionan lentitud en el servicio de mesa en Casa Bruno · Centro.",
    severity: "warning",
    createdAt: "2026-07-17T10:30:00.000Z",
  },
];

export const mockAIRecommendations: AIRecommendation[] = [
  {
    id: "reco_1",
    title: "Mejorar el tiempo de atención",
    description:
      "3 de las últimas reseñas mencionan esperas largas. Revisa los turnos de sala en las horas punta.",
    priority: "high",
  },
  {
    id: "reco_2",
    title: "Pedir reseñas a clientes satisfechos",
    description:
      "Tienes pocas solicitudes de reseña enviadas este mes. Aprovecha los momentos de satisfacción para pedirlas con el código QR.",
    priority: "medium",
  },
  {
    id: "reco_3",
    title: "Responder las reseñas pendientes",
    description:
      "Hay 4 reseñas sin respuesta, incluidas 2 negativas. Responder a tiempo mejora la percepción de la marca.",
    priority: "high",
  },
  {
    id: "reco_4",
    title: "Revisar comentarios sobre limpieza",
    description:
      "Dos reseñas recientes mencionan la limpieza de los baños en Casa Bruno · Centro.",
    priority: "medium",
  },
];

export const mockReviewRequests: ReviewRequest[] = [
  {
    id: "req_1",
    businessId: "biz_1",
    locationId: "loc_1",
    channel: "whatsapp",
    recipient: "+34 600 123 456",
    status: "completed",
    sentAt: "2026-07-14T13:00:00.000Z",
  },
  {
    id: "req_2",
    businessId: "biz_1",
    locationId: "loc_2",
    channel: "email",
    recipient: "cliente.frecuente@example.com",
    status: "sent",
    sentAt: "2026-07-20T11:00:00.000Z",
  },
];

export const mockRatingTrend: RatingTrendPoint[] = [
  { month: "Feb", averageRating: 4.6 },
  { month: "Mar", averageRating: 4.5 },
  { month: "Abr", averageRating: 4.4 },
  { month: "May", averageRating: 4.5 },
  { month: "Jun", averageRating: 4.3 },
  { month: "Jul", averageRating: 4.1 },
];

export const mockRatingDistribution: RatingDistributionEntry[] = [
  { stars: 5, count: 48 },
  { stars: 4, count: 31 },
  { stars: 3, count: 12 },
  { stars: 2, count: 7 },
  { stars: 1, count: 5 },
];

export const mockDashboardMetrics: DashboardMetrics = {
  averageRating: 4.1,
  averageRatingChange: -4,
  totalReviews: 103,
  newReviewsThisMonth: 14,
  pendingResponses: mockReviews.filter((r) => r.status === "pending").length,
};
