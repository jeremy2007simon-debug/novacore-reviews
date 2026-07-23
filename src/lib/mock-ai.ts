import type { Review } from "./types";

/**
 * Generador de respuestas simuladas.
 *
 * En esta fase no se llama a la API de OpenAI: se devuelven plantillas de
 * texto variadas según el sentimiento de la reseña, solo para poder probar
 * el flujo de edición y aprobación de respuestas en la interfaz.
 */
const templatesBySentiment: Record<Review["sentiment"], ((name: string) => string)[]> = {
  positive: [
    (name) =>
      `¡Muchas gracias por tu reseña, ${name}! Nos alegra muchísimo saber que disfrutaste de la experiencia. Esperamos verte de nuevo muy pronto.`,
    (name) =>
      `¡Qué alegría leerte, ${name}! Compartiremos tu comentario con todo el equipo, significa mucho para nosotros. ¡Hasta pronto!`,
    (name) =>
      `Gracias, ${name}, por tomarte el tiempo de contarnos tu experiencia. Nos encanta saber que todo estuvo a tu gusto. ¡Te esperamos de nuevo!`,
  ],
  neutral: [
    (name) =>
      `Gracias por tu comentario, ${name}. Tomamos nota de tus impresiones para seguir mejorando y esperamos poder ofrecerte una experiencia aún mejor la próxima vez.`,
    (name) =>
      `Hola ${name}, gracias por contarnos cómo fue tu visita. Vamos a revisar los puntos que mencionas para mejorar. ¡Esperamos verte pronto de nuevo!`,
    (name) =>
      `Agradecemos tu sinceridad, ${name}. Estamos trabajando para que cada visita sea excelente y tendremos en cuenta tu opinión.`,
  ],
  negative: [
    (name) =>
      `Hola ${name}, sentimos mucho que tu experiencia no haya sido la esperada. Nos tomamos muy en serio tu comentario y ya estamos trabajando para mejorarlo. Nos encantaría tener otra oportunidad.`,
    (name) =>
      `Lamentamos lo ocurrido, ${name}. Gracias por avisarnos: vamos a revisar internamente lo que comentas para que no se repita. Si quieres contarnos más detalles, estamos a tu disposición.`,
    (name) =>
      `${name}, disculpa las molestias. Esto no refleja el servicio que queremos ofrecer y ya lo estamos corrigiendo. Esperamos poder recuperar tu confianza pronto.`,
  ],
};

export function generateMockReviewResponse(review: Review, variant = 0): string {
  const templates = templatesBySentiment[review.sentiment];
  const template = templates[variant % templates.length];
  return template(review.authorName);
}
