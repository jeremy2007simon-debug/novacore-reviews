import { Bell } from "lucide-react";
import { ComingSoon } from "@/components/states/coming-soon";

export default function AlertsPage() {
  return (
    <ComingSoon
      icon={Bell}
      title="Centro de alertas"
      description="Configura reglas de aviso para reseñas negativas, caídas de valoración y menciones de palabras clave. Disponible en una próxima fase."
    />
  );
}
