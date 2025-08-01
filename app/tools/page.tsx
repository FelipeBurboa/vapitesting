import { getTools } from "@/lib/api";
import { ToolsList } from "./components/tools-list";

export default async function ToolsPage() {
  try {
    const tools = await getTools({ limit: 100 });

    return <ToolsList tools={tools} />;
  } catch (error) {
    console.error("Error fetching tools:", error);

    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center p-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-red-600 mb-4">
              Error al cargar las herramientas
            </h1>
            <p className="text-muted-foreground mb-4">
              Error al cargar las herramientas. Por favor, verifica tu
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
