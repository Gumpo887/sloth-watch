import { useState } from "react";
import { motion } from "motion/react";
import { MapPin, Search, Filter, ZoomIn } from "lucide-react";
import { Card } from "../components/Card";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Modal } from "../components/Modal";

type Marker = {
  id: string;
  type: "sighting" | "injured" | "rescue";
  lat: number;
  lng: number;
  condition: string;
  date: string;
  description: string;
  status: string;
};

export default function MapView() {
  const [selectedMarker, setSelectedMarker] = useState<Marker | null>(null);
  const [filter, setFilter] = useState<string>("all");

  const markers: Marker[] = [
    { id: "1", type: "sighting", lat: 9.93, lng: -84.09, condition: "Healthy", date: "2026-04-06", description: "Adult sloth spotted in tree near main entrance", status: "Validated" },
    { id: "2", type: "injured", lat: 9.92, lng: -84.10, condition: "Injured", date: "2026-04-05", description: "Young sloth with visible injury on limb", status: "In Progress" },
    { id: "3", type: "rescue", lat: 9.94, lng: -84.08, condition: "Critical", date: "2026-04-04", description: "Sloth in distress, rescue team dispatched", status: "Rescue In Progress" },
    { id: "4", type: "sighting", lat: 9.91, lng: -84.11, condition: "Healthy", date: "2026-04-03", description: "Mother with baby spotted resting", status: "Resolved" },
    { id: "5", type: "injured", lat: 9.95, lng: -84.07, condition: "Injured", date: "2026-04-06", description: "Sloth near road, appears disoriented", status: "Pending" }
  ];

  const getMarkerColor = (type: string) => {
    switch (type) {
      case "sighting": return "bg-success";
      case "injured": return "bg-warning";
      case "rescue": return "bg-destructive";
      default: return "bg-primary";
    }
  };

  const getStatusVariant = (status: string): "default" | "success" | "warning" | "danger" | "info" => {
    switch (status) {
      case "Validated": return "success";
      case "In Progress": return "warning";
      case "Rescue In Progress": return "danger";
      case "Resolved": return "success";
      default: return "info";
    }
  };

  const filteredMarkers = filter === "all" ? markers : markers.filter(m => m.type === filter);

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col lg:flex-row">
      <div className="lg:w-2/3 relative bg-accent/20 overflow-hidden">
        <div className="absolute top-4 left-4 right-4 z-10 flex gap-2">
          <div className="flex-1 bg-card rounded-xl shadow-lg p-3 flex items-center gap-2">
            <Search className="w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search location..."
              className="flex-1 bg-transparent outline-none"
            />
          </div>
          <Button variant="secondary" className="shadow-lg">
            <Filter className="w-5 h-5" />
          </Button>
        </div>

        <div className="absolute bottom-4 right-4 z-10 space-y-2">
          <Button variant="secondary" size="sm" className="shadow-lg">
            <ZoomIn className="w-4 h-4" />
          </Button>
        </div>

        <div className="w-full h-full relative bg-gradient-to-br from-green-50 to-emerald-100">
          <svg className="w-full h-full">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(45, 95, 63, 0.05)" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {filteredMarkers.map((marker, index) => (
            <motion.div
              key={marker.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="absolute cursor-pointer"
              style={{
                left: `${(marker.lng + 84.11) * 800}%`,
                top: `${(9.95 - marker.lat) * 800}%`,
                transform: "translate(-50%, -50%)"
              }}
              onClick={() => setSelectedMarker(marker)}
            >
              <motion.div
                whileHover={{ scale: 1.2 }}
                className={`w-8 h-8 ${getMarkerColor(marker.type)} rounded-full shadow-lg flex items-center justify-center text-white border-4 border-white`}
              >
                <MapPin className="w-4 h-4" />
              </motion.div>
              <motion.div
                className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 ${getMarkerColor(marker.type)} rounded-full animate-ping`}
                initial={{ scale: 1, opacity: 0.6 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="lg:w-1/3 bg-background border-l border-border overflow-y-auto">
        <div className="p-6 border-b border-border bg-card sticky top-0 z-10">
          <h2 className="text-2xl font-bold mb-4">Recent Reports</h2>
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
              variant={filter === "sighting" ? "primary" : "outline"}
              onClick={() => setFilter("sighting")}
            >
              Sightings
            </Button>
            <Button
              size="sm"
              variant={filter === "injured" ? "primary" : "outline"}
              onClick={() => setFilter("injured")}
            >
              Injured
            </Button>
            <Button
              size="sm"
              variant={filter === "rescue" ? "primary" : "outline"}
              onClick={() => setFilter("rescue")}
            >
              Rescues
            </Button>
          </div>
        </div>

        <div className="p-4 space-y-3">
          {filteredMarkers.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🦥</div>
              <p className="text-muted-foreground">No reports match your filter</p>
            </div>
          ) : (
            filteredMarkers.map((marker) => (
              <motion.div
                key={marker.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <Card
                  hover
                  className="p-4 cursor-pointer"
                  onClick={() => setSelectedMarker(marker)}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 ${getMarkerColor(marker.type)} rounded-xl flex items-center justify-center text-white flex-shrink-0`}>
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="font-medium truncate">{marker.condition} Sloth</h3>
                        <Badge variant={getStatusVariant(marker.status)} className="flex-shrink-0 text-xs">
                          {marker.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{marker.description}</p>
                      <p className="text-xs text-muted-foreground">{marker.date}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))
          )}
        </div>
      </div>

      <Modal
        isOpen={selectedMarker !== null}
        onClose={() => setSelectedMarker(null)}
        title="Sloth Report Details"
        size="md"
      >
        {selectedMarker && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className={`w-16 h-16 ${getMarkerColor(selectedMarker.type)} rounded-2xl flex items-center justify-center text-white text-2xl`}>
                🦥
              </div>
              <div>
                <h3 className="text-xl font-bold">{selectedMarker.condition} Sloth</h3>
                <Badge variant={getStatusVariant(selectedMarker.status)} className="mt-1">
                  {selectedMarker.status}
                </Badge>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-sm text-muted-foreground">Description</label>
                <p className="mt-1">{selectedMarker.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-muted-foreground">Date Reported</label>
                  <p className="mt-1">{selectedMarker.date}</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Type</label>
                  <p className="mt-1 capitalize">{selectedMarker.type}</p>
                </div>
              </div>

              <div>
                <label className="text-sm text-muted-foreground">Coordinates</label>
                <p className="mt-1 font-mono text-sm">{selectedMarker.lat}, {selectedMarker.lng}</p>
              </div>
            </div>

            <div className="flex gap-2 pt-4">
              <Button className="flex-1">View Full Details</Button>
              <Button variant="outline" className="flex-1">Share</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
