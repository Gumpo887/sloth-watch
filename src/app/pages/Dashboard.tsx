import { useState } from "react";
import { motion } from "motion/react";
import { Clock, CheckCircle2, AlertTriangle, TrendingUp } from "lucide-react";
import { Card } from "../components/Card";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";

type Report = {
  id: string;
  location: string;
  condition: string;
  status: "pending" | "validated" | "in_progress" | "resolved";
  date: string;
  description: string;
};

export default function Dashboard() {
  const [filter, setFilter] = useState<string>("all");

  const reports: Report[] = [
    { id: "1", location: "Parque Manuel Antonio", condition: "Sano", status: "validated", date: "2026-04-06", description: "Pérezoso adulto visto en un árbol cerca de la entrada principal" },
    { id: "2", location: "Playa Tortuguero", condition: "Herido", status: "in_progress", date: "2026-04-05", description: "Pérezoso joven con una lesión visible en una extremidad" },
    { id: "3", location: "Reserva Monteverde", condition: "Crítico", status: "resolved", date: "2026-04-04", description: "Pérezoso rescatado con éxito; se recupera en el centro" },
    { id: "4", location: "Parque Nacional Cahuita", condition: "Sano", status: "validated", date: "2026-04-03", description: "Madre con cría vistas descansando" },
    { id: "5", location: "Puerto Viejo", condition: "Herido", status: "pending", date: "2026-04-02", description: "Pérezoso cerca de la carretera, parece desorientado" }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "validated": return <CheckCircle2 className="w-5 h-5 text-success" />;
      case "in_progress": return <Clock className="w-5 h-5 text-warning" />;
      case "resolved": return <CheckCircle2 className="w-5 h-5 text-success" />;
      default: return <AlertTriangle className="w-5 h-5 text-warning" />;
    }
  };

  const getStatusVariant = (status: string): "default" | "success" | "warning" | "danger" | "info" => {
    switch (status) {
      case "validated": return "success";
      case "in_progress": return "warning";
      case "resolved": return "success";
      default: return "info";
    }
  };

  const getStatusLabel = (status: Report["status"]) => {
    switch (status) {
      case "pending": return "Pendiente";
      case "validated": return "Validado";
      case "in_progress": return "En progreso";
      case "resolved": return "Resuelto";
    }
  };

  const filteredReports = filter === "all" ? reports : reports.filter(r => r.status === filter);

  const stats = [
    { label: "Total de reportes", value: reports.length, icon: TrendingUp, color: "primary" },
    { label: "Pendientes", value: reports.filter(r => r.status === "pending").length, icon: Clock, color: "warning" },
    { label: "En progreso", value: reports.filter(r => r.status === "in_progress").length, icon: AlertTriangle, color: "warning" },
    { label: "Resueltos", value: reports.filter(r => r.status === "resolved").length, icon: CheckCircle2, color: "success" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/20 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Mi panel</h1>
          <p className="text-muted-foreground">Sigue tus reportes y su evolución</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + index * 0.05 }}>
                <Card className="p-6">
                  <Icon className={`w-8 h-8 mb-3 text-${stat.color}`} />
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Tus reportes</h2>
            <div className="flex gap-2">
              <Button size="sm" variant={filter === "all" ? "primary" : "outline"} onClick={() => setFilter("all")}>Todos</Button>
              <Button size="sm" variant={filter === "pending" ? "primary" : "outline"} onClick={() => setFilter("pending")}>Pendientes</Button>
              <Button size="sm" variant={filter === "in_progress" ? "primary" : "outline"} onClick={() => setFilter("in_progress")}>En progreso</Button>
              <Button size="sm" variant={filter === "resolved" ? "primary" : "outline"} onClick={() => setFilter("resolved")}>Resueltos</Button>
            </div>
          </div>

          {filteredReports.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🦥</div>
              <h3 className="text-xl font-medium mb-2">No se han encontrado reportes</h3>
              <p className="text-muted-foreground mb-6">No hay reportes que coincidan con el filtro actual</p>
              <Button onClick={() => setFilter("all")}>Ver todos los reportes</Button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredReports.map((report, index) => (
                <motion.div key={report.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }}>
                  <Card hover className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        {getStatusIcon(report.status)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <div>
                            <h3 className="font-semibold mb-1">{report.location}</h3>
                            <p className="text-sm text-muted-foreground line-clamp-2">{report.description}</p>
                          </div>
                          <Badge variant={getStatusVariant(report.status)} className="flex-shrink-0 capitalize">
                            {getStatusLabel(report.status)}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>📍 {report.location}</span>
                          <span>🩺 {report.condition}</span>
                          <span>📅 {report.date}</span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Ver detalle</Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
