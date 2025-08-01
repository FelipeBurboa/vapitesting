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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatDistanceToNow, format } from "date-fns";
import {
  Search,
  Phone,
  Clock,
  DollarSign,
  PlayCircle,
  StopCircle,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import type { Call } from "@/schemas/vapi";

interface CallsListProps {
  calls: Call[];
}

export function CallsList({ calls }: CallsListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredCalls = calls.filter((call) => {
    const matchesSearch =
      call.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (call.assistantId &&
        call.assistantId.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (call.transcript &&
        call.transcript.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (call.summary &&
        call.summary.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus =
      statusFilter === "all" || call.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleRefresh = () => {
    window.location.reload();
  };

  const getStatusColor = (status?: string | null) => {
    if (!status) return "bg-gray-500";
    switch (status.toLowerCase()) {
      case "ended":
        return "bg-gray-500";
      case "success":
        return "bg-green-500";
      case "error":
        return "bg-red-500";
      case "waiting":
        return "bg-yellow-500";
      case "active":
      case "in-progress":
        return "bg-blue-500";
      case "scheduled":
        return "bg-purple-500";
      case "queued":
        return "bg-orange-500";
      default:
        return "bg-gray-500";
    }
  };

  const getEndedReasonColor = (reason?: string) => {
    if (!reason) return "bg-gray-500";
    switch (reason.toLowerCase()) {
      case "customer-ended-call":
        return "bg-blue-500";
      case "assistant-ended-call":
        return "bg-green-500";
      case "error":
        return "bg-red-500";
      case "timeout":
        return "bg-orange-500";
      default:
        return "bg-gray-500";
    }
  };

  const formatDuration = (
    startedAt?: string | null,
    endedAt?: string | null
  ) => {
    if (!startedAt) return "Unknown";
    if (!endedAt) return "Ongoing";
    const start = new Date(startedAt);
    const end = new Date(endedAt);
    const duration = Math.round((end.getTime() - start.getTime()) / 1000);

    const minutes = Math.floor(duration / 60);
    const seconds = duration % 60;
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const uniqueStatuses = Array.from(
    new Set(calls.map((call) => call.status).filter(Boolean))
  );

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Llamadas</h1>
          <p className="text-muted-foreground">
            Monitoriza y analiza tus sesiones de llamadas
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button onClick={handleRefresh} variant="outline" size="sm">
            <RefreshCw className="mr-2 h-4 w-4" />
            Actualizar
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col space-y-4 md:flex-row md:items-center md:space-y-0 md:space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar llamadas por ID, asistente, transcripción o resumen..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los Estados</SelectItem>
                {uniqueStatuses.map((status) => (
                  <SelectItem key={status} value={status || ""}>
                    {status
                      ? status.charAt(0).toUpperCase() + status.slice(1)
                      : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total de Llamadas
            </CardTitle>
            <Phone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{calls.length}</div>
            <p className="text-xs text-muted-foreground">
              {filteredCalls.length !== calls.length &&
                `${filteredCalls.length} mostrados después de filtrar`}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Llamadas Completadas
            </CardTitle>
            <StopCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {calls.filter((c) => c.status === "ended").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Llamadas completadas exitosamente
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Costo Total de Llamadas
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              $
              {calls
                .reduce((sum, call) => sum + (call.cost || 0), 0)
                .toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground">
              Costo total de las llamadas
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Duración Promedio de Llamadas
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(() => {
                const completedCalls = calls.filter(
                  (c) => c.endedAt && c.startedAt
                );
                if (completedCalls.length === 0) return "0:00";

                const totalDuration = completedCalls.reduce((sum, call) => {
                  if (!call.endedAt || !call.startedAt) return sum;
                  const duration = Math.round(
                    (new Date(call.endedAt).getTime() -
                      new Date(call.startedAt).getTime()) /
                      1000
                  );
                  return sum + duration;
                }, 0);

                const avgDuration = Math.round(
                  totalDuration / completedCalls.length
                );
                const minutes = Math.floor(avgDuration / 60);
                const seconds = avgDuration % 60;
                return `${minutes}:${seconds.toString().padStart(2, "0")}`;
              })()}
            </div>
            <p className="text-xs text-muted-foreground">
              Duración promedio de las llamadas
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Calls Table */}
      <Card>
        <CardHeader>
          <CardTitle>Llamadas Recientes</CardTitle>
          <CardDescription>
            Mostrando {filteredCalls.length} de {calls.length} llamadas
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredCalls.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID de Llamada</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Duración</TableHead>
                  <TableHead>Costo</TableHead>
                  <TableHead>Creado</TableHead>
                  <TableHead>Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCalls.map((call) => (
                  <TableRow key={call.id}>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium">
                          {call.id.slice(0, 8)}...
                        </span>
                        <span className="text-xs text-muted-foreground">
                          Assistant:{" "}
                          {call.assistantId
                            ? call.assistantId.slice(0, 8) + "..."
                            : "N/A"}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {call.type
                          ? call.type.replace(/([A-Z])/g, " $1").trim()
                          : "Unknown"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col space-y-1">
                        <Badge
                          className={`text-white ${getStatusColor(
                            call.status || "unknown"
                          )} w-fit`}
                        >
                          {call.status || "unknown"}
                        </Badge>
                        {call.endedReason && (
                          <Badge
                            variant="outline"
                            className={`text-xs ${getEndedReasonColor(
                              call.endedReason
                            )} text-white w-fit`}
                          >
                            {call.endedReason.replace(/-/g, " ")}
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>
                          {formatDuration(call.startedAt, call.endedAt)}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {call.cost ? (
                        <span className="font-mono">
                          ${call.cost.toFixed(4)}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      <div className="flex flex-col">
                        <span>
                          {call.startedAt
                            ? format(new Date(call.startedAt), "MMM dd, HH:mm")
                            : "Unknown"}
                        </span>
                        <span className="text-xs">
                          {call.startedAt
                            ? formatDistanceToNow(new Date(call.startedAt), {
                                addSuffix: true,
                              })
                            : "-"}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {call.recordingUrl && (
                          <Button
                            size="sm"
                            variant="outline"
                            title="Escuchar audio"
                            onClick={() =>
                              window.open(call.recordingUrl, "_blank")
                            }
                          >
                            <PlayCircle className="h-3 w-3" />
                          </Button>
                        )}
                        {/*    {call.webCallUrl && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              window.open(call.webCallUrl || "", "_blank")
                            }
                          >
                            <ExternalLink className="h-3 w-3" />
                          </Button>
                        )} */}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">
                {searchTerm || statusFilter !== "all"
                  ? "No calls found matching your filters."
                  : "No calls found."}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Call Details Cards */}
      {filteredCalls.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredCalls.slice(0, 6).map((call) => (
            <Card key={call.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-sm">
                      {call.id.slice(0, 16)}...
                    </CardTitle>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge
                        className={`text-white ${getStatusColor(
                          call.status || "unknown"
                        )}`}
                      >
                        {call.status || "unknown"}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {formatDuration(call.startedAt, call.endedAt)}
                      </span>
                    </div>
                  </div>
                  <div className="text-right text-xs text-muted-foreground">
                    {call.cost && <div>${call.cost.toFixed(4)}</div>}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {call.summary && (
                    <div>
                      <h4 className="text-sm font-medium">Resumen</h4>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {call.summary}
                      </p>
                    </div>
                  )}

                  {call.transcript && (
                    <div>
                      <h4 className="text-sm font-medium">Transcripción</h4>
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {call.transcript}
                      </p>
                    </div>
                  )}

                  <div className="text-xs text-muted-foreground">
                    Started{" "}
                    {call.startedAt
                      ? formatDistanceToNow(new Date(call.startedAt), {
                          addSuffix: true,
                        })
                      : "Unknown time"}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
