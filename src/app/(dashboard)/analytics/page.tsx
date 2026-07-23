import { BarChart3 } from "lucide-react";
import { ComingSoon } from "@/components/states/coming-soon";

export default function AnalyticsPage() {
  return (
    <ComingSoon
      icon={BarChart3}
      title="Analítica avanzada"
      description="Próximamente encontrarás aquí comparativas entre locales, tendencias por categoría y análisis de sentimiento en profundidad."
    />
  );
}
