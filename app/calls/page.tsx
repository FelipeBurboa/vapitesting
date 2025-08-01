import { getCalls } from "@/lib/api";
import { CallsList } from "./components/calls-list";

export default async function CallsPage() {
  try {
    const calls = await getCalls({ limit: 100 });

    return <CallsList calls={calls} />;
  } catch (error) {
    console.error("Error fetching calls:", error);

    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center p-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-red-600 mb-4">
              Error al cargar las llamadas
            </h1>
            <p className="text-muted-foreground mb-4">
              Error al cargar las llamadas. Por favor, verifica tu configuración
              de token de VAPI.
            </p>
            <p className="text-sm text-muted-foreground">
              Error: {error instanceof Error ? error.message : "Unknown error"}
            </p>
          </div>
        </div>
      </div>
    );
  }
}
