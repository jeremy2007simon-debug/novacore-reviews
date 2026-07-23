import { Star } from "lucide-react";
import { ComingSoon } from "@/components/states/coming-soon";

export default function ReviewsPage() {
  return (
    <ComingSoon
      icon={Star}
      title="Gestión de reseñas"
      description="Aquí podrás ver, filtrar y responder todas tus reseñas de Google en un solo lugar. Esta sección se construirá en una próxima fase."
    />
  );
}
