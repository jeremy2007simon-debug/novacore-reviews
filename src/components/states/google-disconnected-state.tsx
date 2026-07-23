import { Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface GoogleDisconnectedStateProps {
  locationName: string;
  onConnect?: () => void;
}

export function GoogleDisconnectedState({
  locationName,
  onConnect,
}: GoogleDisconnectedStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-dashed border-border bg-card/40 px-6 py-16 text-center">
      <span className="mb-2 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <Link2 className="size-6" aria-hidden="true" />
      </span>
      <p className="text-base font-semibold text-foreground">
        {locationName} no está conectado con Google
      </p>
      <p className="mt-1 max-w-md text-sm text-muted-foreground">
        Conecta este local con Google Business Profile para centralizar sus
        reseñas, ver estadísticas y responder desde NovaCore.
      </p>
      <Button className="mt-4" onClick={onConnect}>
        Conectar con Google
      </Button>
    </div>
  );
}
