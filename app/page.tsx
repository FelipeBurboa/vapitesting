import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Wrench, Phone, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Empresa Dashboard</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Gestiona tus asistentes de voz, herramientas y análisis de llamadas en
          un solo lugar
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto mt-12">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <div className="flex items-center space-x-2">
              <User className="h-8 w-8 text-blue-600" />
              <CardTitle>Asistentes</CardTitle>
            </div>
            <CardDescription>
              Gestiona tus asistentes de voz y sus configuraciones
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/assistants">
              <Button className="w-full">
                Ver Asistentes
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Wrench className="h-8 w-8 text-green-600" />
              <CardTitle>Herramientas</CardTitle>
            </div>
            <CardDescription>
              Configura y gestiona tus integraciones y herramientas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/tools">
              <Button className="w-full">
                Ver Herramientas
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Phone className="h-8 w-8 text-purple-600" />
              <CardTitle>Llamadas</CardTitle>
            </div>
            <CardDescription>
              Monitoriza las sesiones de llamadas y analiza el rendimiento
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/calls">
              <Button className="w-full">
                Ver Llamadas
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
