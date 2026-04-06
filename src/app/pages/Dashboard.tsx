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
    { id: "1", location: "Manuel Antonio Park", condition: "Healthy", status: "validated", date: "2026-04-06", description: "Adult sloth spotted in tree near main entrance" },
    { id: "2", location: "Tortuguero Beach", condition: "Injured", status: "in_progress", date: "2026-04-05", description: "Young sloth with visible injury on limb" },
    { id: "3", location: "Monteverde Reserve", condition: "Critical", status: "resolved", date: "2026-04-04", description: "Sloth rescued successfully, recovering at center" },
    { id: "4", location: "Cahuita National Park", condition: "Healthy", status: "validated", date: "2026-04-03", description: "Mother with baby spotted resting" },
    { id: "5", location: "Puerto Viejo", condition: "Injured", status: "pending", date: "2026-04-02", description: "Sloth near road, appears disoriented" }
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

  const filteredReports = filter === "all" ? reports : reports.filter(r => r.status === filter);

  const stats = [
    { label: "Total Reports", value: reports.length, icon: TrendingUp, color: "primary" },
    { label: "Pending", value: reports.filter(r => r.status === "pending").length, icon: Clock, color: "warning" },
    { label: "In Progress", value: reports.filter(r => r.status === "in_progress").length, icon: AlertTriangle, color: "warning" },
    { label: "Resolved", value: reports.filter(r => r.status === "resolved").length, icon: CheckCircle2, color: "success" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/20 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">My Dashboard</h1>
          <p className="text-muted-foreground">Track your reports and their progress</p>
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
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.05 }}
              >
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
            <h2 className="text-2xl font-bold">Your Reports</h2>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant={filter === "all" ? "primary" : "outline"}
                onClick={() => setFilter("all")}
              >
                All
              </Button>
              <Button
                size="sm"
                variant={filter === "pending" ? "primary" : "outline"}
                onClick={() => setFilter("pending")}
              >
                Pending
              </Button>
              <Button
                size="sm"
                variant={filter === "in_progress" ? "primary" : "outline"}
                onClick={() => setFilter("in_progress")}
              >
                In Progress
              </Button>
              <Button
                size="sm"
                variant={filter === "resolved" ? "primary" : "outline"}
                onClick={() => setFilter("resolved")}
              >
                Resolved
              </Button>
            </div>
          </div>

          {filteredReports.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🦥</div>
              <h3 className="text-xl font-medium mb-2">No Reports Found</h3>
              <p className="text-muted-foreground mb-6">No reports match your current filter</p>
              <Button onClick={() => setFilter("all")}>View All Reports</Button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredReports.map((report, index) => (
                <motion.div
                  key={report.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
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
                            {report.status.replace("_", " ")}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>📍 {report.location}</span>
                          <span>🩺 {report.condition}</span>
                          <span>📅 {report.date}</span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">View Details</Button>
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
