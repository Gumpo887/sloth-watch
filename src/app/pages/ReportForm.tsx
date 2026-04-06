import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Camera, AlertTriangle, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Input } from "../components/Input";
import { Textarea } from "../components/Textarea";
import { toast } from "sonner";

type FormData = {
  location: string;
  latitude: string;
  longitude: string;
  condition: "healthy" | "injured" | "urgent" | "";
  description: string;
  photo: File | null;
};

export default function ReportForm() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    location: "",
    latitude: "",
    longitude: "",
    condition: "",
    description: "",
    photo: null
  });
  const [loading, setLoading] = useState(false);

  const conditions = [
    { value: "healthy", label: "Sano", icon: "😊", color: "success" },
    { value: "injured", label: "Herido", icon: "🤕", color: "warning" },
    { value: "urgent", label: "Crítico", icon: "🚨", color: "danger" }
  ];

  const handleNext = () => {
    if (step === 1 && !formData.location) {
      toast.error("Introduce una ubicación");
      return;
    }
    if (step === 2 && !formData.condition) {
      toast.error("Selecciona un estado");
      return;
    }
    setStep(step + 1);
  };

  const handleBack = () => setStep(step - 1);

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    toast.success("Reporte enviado correctamente");
    navigate("/dashboard");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, photo: e.target.files[0] });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/20 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-center mb-3">Reportar un avistamiento de perezoso</h1>
          <p className="text-center text-muted-foreground">Ayúdanos a proteger y rescatar perezosos que lo necesitan</p>
        </motion.div>

        <div className="flex justify-center mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  i <= step
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {i < step ? <CheckCircle2 className="w-5 h-5" /> : i}
              </div>
              {i < 4 && (
                <div
                  className={`w-12 sm:w-20 h-1 transition-all ${
                    i < step ? "bg-primary" : "bg-muted"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <Card className="p-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl">Ubicación</h2>
                    <p className="text-sm text-muted-foreground">¿Dónde viste al perezoso?</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <Input
                    label="Descripción de la ubicación"
                    placeholder="Ej.: cerca de la entrada del parque, detrás del edificio principal"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Latitud"
                      type="number"
                      placeholder="9.9281"
                      value={formData.latitude}
                      onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
                    />
                    <Input
                      label="Longitud"
                      type="number"
                      placeholder="-84.0907"
                      value={formData.longitude}
                      onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
                    />
                  </div>
                  <div className="bg-accent/50 p-4 rounded-xl border border-border">
                    <p className="text-sm text-muted-foreground mb-2">📍 Consejo: activa la ubicación para obtener coordenadas automáticas</p>
                    <Button variant="outline" size="sm">Usar ubicación actual</Button>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl">Estado</h2>
                    <p className="text-sm text-muted-foreground">¿Cuál es el estado del perezoso?</p>
                  </div>
                </div>

                <div className="grid gap-4">
                  {conditions.map((condition) => (
                    <motion.button
                      key={condition.value}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setFormData({ ...formData, condition: condition.value as FormData["condition"] })}
                      className={`p-6 rounded-xl border-2 transition-all text-left ${
                        formData.condition === condition.value
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/30"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-4xl">{condition.icon}</span>
                        <div className="flex-1">
                          <div className="text-lg font-medium">{condition.label}</div>
                          <div className="text-sm text-muted-foreground">
                            {condition.value === "healthy" && "El perezoso parece sano y activo"}
                            {condition.value === "injured" && "El perezoso muestra signos de lesión"}
                            {condition.value === "urgent" && "El perezoso necesita rescate inmediato"}
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Camera className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl">Foto</h2>
                    <p className="text-sm text-muted-foreground">Añade una foto para ayudar a identificar al perezoso</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                      id="photo-upload"
                    />
                    <label htmlFor="photo-upload" className="cursor-pointer block">
                      {formData.photo ? (
                        <div>
                          <CheckCircle2 className="w-12 h-12 mx-auto mb-3 text-success" />
                          <p className="font-medium">{formData.photo.name}</p>
                          <p className="text-sm text-muted-foreground mt-1">Haz clic para cambiarla</p>
                        </div>
                      ) : (
                        <div>
                          <Camera className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                          <p className="font-medium">Haz clic para subir una foto</p>
                          <p className="text-sm text-muted-foreground mt-1">PNG o JPG de hasta 10 MB</p>
                        </div>
                      )}
                    </label>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="mb-6">
                  <h2 className="text-xl mb-2">Detalles adicionales</h2>
                  <p className="text-sm text-muted-foreground">Cualquier otra información que pueda ser útil</p>
                </div>

                <Textarea
                  label="Descripción"
                  placeholder="Describe la situación, el comportamiento o cualquier otro detalle relevante..."
                  rows={6}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />

                <div className="mt-6 p-4 bg-accent/50 rounded-xl border border-border">
                  <h3 className="font-medium mb-2">Resumen del reporte</h3>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>📍 Ubicación: {formData.location || "No especificada"}</p>
                    <p>🩺 Estado: {formData.condition ? conditions.find(c => c.value === formData.condition)?.label : "No especificado"}</p>
                    <p>📷 Foto: {formData.photo ? "Adjunta" : "Ninguna"}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex gap-3 mt-8">
            {step > 1 && (
              <Button variant="outline" onClick={handleBack} className="flex-1">
                <ChevronLeft className="w-4 h-4" />
                Atrás
              </Button>
            )}
            {step < 4 ? (
              <Button onClick={handleNext} className="flex-1">
                Siguiente
                <ChevronRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} loading={loading} className="flex-1">
                Enviar reporte
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
