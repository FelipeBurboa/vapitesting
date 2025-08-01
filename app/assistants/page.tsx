import { getAssistants } from "@/lib/api";
import { AssistantsList } from "./components/assistants-list";

export default async function AssistantsPage() {
  try {
    const assistants = await getAssistants({ limit: 100 });

    return <AssistantsList assistants={assistants} />;
  } catch (error) {
    console.error("Error fetching assistants:", error);

    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center p-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-red-600 mb-4">
              Error al cargar los asistentes
            </h1>
            <p className="text-muted-foreground mb-4">
              Error al cargar los asistentes. Por favor, verifica tu
              configuración de token de VAPI.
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
