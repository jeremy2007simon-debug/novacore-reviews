import { Plug } from "lucide-react";
import { ComingSoon } from "@/components/states/coming-soon";

export default function IntegrationsPage() {
  return (
    <ComingSoon
      icon={Plug}
      title="Integraciones"
      description="Conecta Google Business Profile y otras plataformas de reseñas. Disponible en una próxima fase."
    />
  );
}
