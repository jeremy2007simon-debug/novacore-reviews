import { QrCode } from "lucide-react";
import { ComingSoon } from "@/components/states/coming-soon";

export default function RequestReviewsPage() {
  return (
    <ComingSoon
      icon={QrCode}
      title="Solicitar reseñas"
      description="Genera enlaces y códigos QR para pedir reseñas a tus clientes por email, SMS o WhatsApp. Disponible en una próxima fase."
    />
  );
}
