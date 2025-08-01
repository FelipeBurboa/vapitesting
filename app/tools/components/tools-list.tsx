"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDistanceToNow } from "date-fns";
import {
  Search,
  Wrench,
  Code,
  Server,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import type { Tool } from "@/schemas/vapi";

interface ToolsListProps {
  tools: Tool[];
}

export function ToolsList({ tools }: ToolsListProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTools = tools.filter(
    (tool) =>
      tool.function.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tool.function.description
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      tool.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleRefresh = () => {
    window.location.reload();
  };

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case "function":
        return "bg-blue-500";
      case "query":
        return "bg-green-500";
      case "webhook":
        return "bg-purple-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Herramientas</h1>
          <p className="text-muted-foreground">
            Gestiona tus herramientas y sus integraciones
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button onClick={handleRefresh} variant="outline" size="sm">
            <RefreshCw className="mr-2 h-4 w-4" />
            Actualizar
          </Button>
        </div>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar herramientas por nombre, descripción o tipo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total de Herramientas
            </CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{tools.length}</div>
            <p className="text-xs text-muted-foreground">
              {filteredTools.length !== tools.length &&
                `${filteredTools.length} shown after filtering`}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Functions</CardTitle>
            <Code className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {tools.filter((t) => t.type === "function").length}
            </div>
            <p className="text-xs text-muted-foreground">Function-type tools</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Queries</CardTitle>
            <Search className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {tools.filter((t) => t.type === "query").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Herramientas de tipo Query
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Con Servidores
            </CardTitle>
            <Server className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {tools.filter((t) => t.server).length}
            </div>
            <p className="text-xs text-muted-foreground">
              Herramientas con endpoints de servidor
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tools Grid */}
      {filteredTools.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <Card key={tool.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">
                      {tool.function.name}
                    </CardTitle>
                    <div className="flex items-center space-x-2">
                      <Badge
                        className={`text-white ${getTypeColor(tool.type)}`}
                      >
                        {tool.type}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {tool.id.slice(0, 8)}...
                      </span>
                    </div>
                  </div>
                </div>
                {tool.function.description && (
                  <CardDescription className="line-clamp-2">
                    {tool.function.description}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {/* Parameters */}
                  {tool.function.parameters && (
                    <div>
                      <h4 className="text-sm font-medium mb-1">Parámetros</h4>
                      <div className="text-sm text-muted-foreground">
                        {tool.function.parameters.properties
                          ? Object.keys(tool.function.parameters.properties)
                              .length + " parameters"
                          : "No parameters"}
                      </div>
                    </div>
                  )}

                  {/* Server URL */}
                  {tool.server?.url && (
                    <div>
                      <h4 className="text-sm font-medium mb-1">Servidor</h4>
                      <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                        <ExternalLink className="h-3 w-3" />
                        <span className="truncate">{tool.server.url}</span>
                      </div>
                    </div>
                  )}

                  {/* Messages */}
                  {tool.messages && tool.messages.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium mb-1">Mensajes</h4>
                      <Badge variant="outline">
                        {tool.messages.length} message
                        {tool.messages.length !== 1 ? "s" : ""}
                      </Badge>
                    </div>
                  )}

                  {/* Timestamps */}
                  <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                    <div>
                      <span className="font-medium">Creado:</span>
                      <br />
                      {formatDistanceToNow(new Date(tool.createdAt), {
                        addSuffix: true,
                      })}
                    </div>
                    <div>
                      <span className="font-medium">Actualizado:</span>
                      <br />
                      {formatDistanceToNow(new Date(tool.updatedAt), {
                        addSuffix: true,
                      })}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <p className="text-muted-foreground">
                {searchTerm
                  ? "No tools found matching your search."
                  : "No tools found."}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Detailed Table View */}
      <Card>
        <CardHeader>
          <CardTitle>Detalles de las Herramientas</CardTitle>
          <CardDescription>
            Mostrando {filteredTools.length} de {tools.length} herramientas
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredTools.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nombre de la Función</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Parámetros</TableHead>
                  <TableHead>Servidor</TableHead>
                  <TableHead>Creado</TableHead>
                  <TableHead>Actualizado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTools.map((tool) => (
                  <TableRow key={tool.id}>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium">
                          {tool.function.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {tool.id.slice(0, 8)}...
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={`text-white ${getTypeColor(tool.type)}`}
                      >
                        {tool.type}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {tool.function.parameters?.properties
                        ? Object.keys(tool.function.parameters.properties)
                            .length
                        : 0}
                    </TableCell>
                    <TableCell>
                      {tool.server?.url ? (
                        <div className="flex items-center space-x-1">
                          <ExternalLink className="h-3 w-3" />
                          <span className="text-xs">Yes</span>
                        </div>
                      ) : (
                        "No"
                      )}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDistanceToNow(new Date(tool.createdAt), {
                        addSuffix: true,
                      })}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDistanceToNow(new Date(tool.updatedAt), {
                        addSuffix: true,
                      })}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">
                {searchTerm
                  ? "No se encontraron herramientas que coincidan con tu búsqueda."
                  : "No se encontraron herramientas."}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
