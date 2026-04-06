import { useState } from "react";
import { motion } from "motion/react";
import { Search, Filter, Users, CheckCircle2, Clock, AlertTriangle, X } from "lucide-react";
import { Card } from "../components/Card";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Modal } from "../components/Modal";
import { Input } from "../components/Input";
import { Textarea } from "../components/Textarea";
import { toast } from "sonner";

type Report = {
  id: string;
  reportedBy: string;
  location: string;
  condition: string;
  status: "pending" | "validated" | "in_progress" | "resolved";
  urgency: "low" | "medium" | "high";
  date: string;
  description: string;
  assignedTo?: string;
};

export default function AdminPanel() {
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [reports, setReports] = useState<Report[]>([
    { id: "1", reportedBy: "Maria Garcia", location: "Manuel Antonio Park", condition: "Healthy", status: "pending", urgency: "low", date: "2026-04-06 10:30", description: "Adult sloth spotted in tree near main entrance" },
    { id: "2", reportedBy: "Carlos Rodriguez", location: "Tortuguero Beach", condition: "Injured", status: "in_progress", urgency: "high", date: "2026-04-05 14:15", description: "Young sloth with visible injury on limb", assignedTo: "Team Alpha" },
    { id: "3", reportedBy: "Ana Martinez", location: "Monteverde Reserve", condition: "Critical", status: "resolved", urgency: "high", date: "2026-04-04 08:45", description: "Sloth rescued successfully, recovering at center", assignedTo: "Team Beta" },
    { id: "4", reportedBy: "Juan Perez", location: "Cahuita National Park", condition: "Healthy", status: "validated", urgency: "low", date: "2026-04-03 16:20", description: "Mother with baby spotted resting" },
    { id: "5", reportedBy: "Sofia Lopez", location: "Puerto Viejo", condition: "Injured", status: "pending", urgency: "medium", date: "2026-04-02 11:00", description: "Sloth near road, appears disoriented" }
  ]);

  const teams = ["Team Alpha", "Team Beta", "Team Gamma"];

  const handleStatusChange = (reportId: string, newStatus: Report["status"]) => {
    setReports(reports.map(r => r.id === reportId ? { ...r, status: newStatus } : r));
    toast.success("Status updated successfully");
  };

  const handleAssignTeam = (reportId: string, team: string) => {
    setReports(reports.map(r => r.id === reportId ? { ...r, assignedTo: team, status: "in_progress" } : r));
    toast.success(`Assigned to ${team}`);
    setSelectedReport(null);
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "high": return "text-destructive";
      case "medium": return "text-warning";
      default: return "text-muted-foreground";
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

  const filteredReports = reports.filter(report => {
    const matchesFilter = filter === "all" || report.status === filter;
    const matchesSearch = searchQuery === "" ||
      report.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.reportedBy.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = [
    { label: "Total Reports", value: reports.length, icon: AlertTriangle },
    { label: "Pending Review", value: reports.filter(r => r.status === "pending").length, icon: Clock },
    { label: "Active Rescues", value: reports.filter(r => r.status === "in_progress").length, icon: Users },
    { label: "Completed", value: reports.filter(r => r.status === "resolved").length, icon: CheckCircle2 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/20 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Admin Panel</h1>
              <p className="text-muted-foreground">Manage reports and coordinate rescue operations</p>
            </div>
          </div>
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
                  <Icon className="w-8 h-8 mb-3 text-primary" />
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        <Card className="p-6">
          <div className="mb-6">
            <div className="flex flex-col md:flex-row gap-4 mb-4">
              <div className="flex-1 relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by location or reporter..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline">
                  <Filter className="w-4 h-4" />
                  Filter
                </Button>
              </div>
            </div>

            <div className="flex gap-2 flex-wrap">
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
                variant={filter === "validated" ? "primary" : "outline"}
                onClick={() => setFilter("validated")}
              >
                Validated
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
              <p className="text-muted-foreground mb-6">Try adjusting your filters or search query</p>
              <Button onClick={() => { setFilter("all"); setSearchQuery(""); }}>Clear Filters</Button>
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
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">🦥</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold">{report.location}</h3>
                              <Badge variant={getStatusVariant(report.status)} className="capitalize text-xs">
                                {report.status.replace("_", " ")}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{report.description}</p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap">
                              <span>👤 {report.reportedBy}</span>
                              <span>📅 {report.date}</span>
                              <span>🩺 {report.condition}</span>
                              <span className={`font-medium ${getUrgencyColor(report.urgency)}`}>
                                ⚠️ {report.urgency.toUpperCase()} Priority
                              </span>
                              {report.assignedTo && <span>👥 {report.assignedTo}</span>}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 flex-shrink-0">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedReport(report)}
                        >
                          Manage
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <Modal
        isOpen={selectedReport !== null}
        onClose={() => setSelectedReport(null)}
        title="Manage Report"
        size="lg"
      >
        {selectedReport && (
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                <span className="text-3xl">🦥</span>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">{selectedReport.location}</h3>
                <div className="flex gap-2 flex-wrap">
                  <Badge variant={getStatusVariant(selectedReport.status)} className="capitalize">
                    {selectedReport.status.replace("_", " ")}
                  </Badge>
                  <Badge variant="default">{selectedReport.condition}</Badge>
                  <Badge variant={selectedReport.urgency === "high" ? "danger" : selectedReport.urgency === "medium" ? "warning" : "default"}>
                    {selectedReport.urgency} priority
                  </Badge>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted-foreground">Reported By</label>
                <p className="mt-1 font-medium">{selectedReport.reportedBy}</p>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Date & Time</label>
                <p className="mt-1 font-medium">{selectedReport.date}</p>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Location</label>
                <p className="mt-1 font-medium">{selectedReport.location}</p>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Assigned Team</label>
                <p className="mt-1 font-medium">{selectedReport.assignedTo || "Not assigned"}</p>
              </div>
            </div>

            <div>
              <label className="text-sm text-muted-foreground">Description</label>
              <p className="mt-1">{selectedReport.description}</p>
            </div>

            <div className="border-t border-border pt-6">
              <h4 className="font-semibold mb-3">Update Status</h4>
              <div className="flex gap-2 flex-wrap">
                <Button
                  size="sm"
                  variant={selectedReport.status === "pending" ? "primary" : "outline"}
                  onClick={() => handleStatusChange(selectedReport.id, "pending")}
                >
                  Pending
                </Button>
                <Button
                  size="sm"
                  variant={selectedReport.status === "validated" ? "primary" : "outline"}
                  onClick={() => handleStatusChange(selectedReport.id, "validated")}
                >
                  Validated
                </Button>
                <Button
                  size="sm"
                  variant={selectedReport.status === "in_progress" ? "primary" : "outline"}
                  onClick={() => handleStatusChange(selectedReport.id, "in_progress")}
                >
                  In Progress
                </Button>
                <Button
                  size="sm"
                  variant={selectedReport.status === "resolved" ? "primary" : "outline"}
                  onClick={() => handleStatusChange(selectedReport.id, "resolved")}
                >
                  Resolved
                </Button>
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <h4 className="font-semibold mb-3">Assign Rescue Team</h4>
              <div className="grid grid-cols-3 gap-3">
                {teams.map((team) => (
                  <Button
                    key={team}
                    variant={selectedReport.assignedTo === team ? "primary" : "outline"}
                    onClick={() => handleAssignTeam(selectedReport.id, team)}
                    className="w-full"
                  >
                    {team}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
