import { Settings } from "lucide-react";
import { ComingSoon } from "@/components/states/coming-soon";

export default function SettingsPage() {
  return (
    <ComingSoon
      icon={Settings}
      title="Configuración"
      description="Ajusta el tono de comunicación, el idioma, los roles del equipo y los datos de tu empresa. Disponible en una próxima fase."
    />
  );
}
