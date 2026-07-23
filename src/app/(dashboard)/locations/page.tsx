import { Building2 } from "lucide-react";
import { ComingSoon } from "@/components/states/coming-soon";

export default function LocationsPage() {
  return (
    <ComingSoon
      icon={Building2}
      title="Gestión de locales"
      description="Administra todos tus locales, su conexión con Google Business Profile y sus datos desde una misma cuenta. Disponible en una próxima fase."
    />
  );
}
