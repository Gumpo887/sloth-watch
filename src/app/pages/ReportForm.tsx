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
    { value: "healthy", label: "Healthy", icon: "😊", color: "success" },
    { value: "injured", label: "Injured", icon: "🤕", color: "warning" },
    { value: "urgent", label: "Critical", icon: "🚨", color: "danger" }
  ];

  const handleNext = () => {
    if (step === 1 && !formData.location) {
      toast.error("Please enter a location");
      return;
    }
    if (step === 2 && !formData.condition) {
      toast.error("Please select a condition");
      return;
    }
    setStep(step + 1);
  };

  const handleBack = () => setStep(step - 1);

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    toast.success("Report submitted successfully!");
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
          <h1 className="text-4xl font-bold text-center mb-3">Report a Sloth Sighting</h1>
          <p className="text-center text-muted-foreground">Help us protect and rescue sloths in need</p>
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
                    <h2 className="text-xl">Location</h2>
                    <p className="text-sm text-muted-foreground">Where did you see the sloth?</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <Input
                    label="Location Description"
                    placeholder="e.g., Near the park entrance, behind the main building"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Latitude"
                      type="number"
                      placeholder="9.9281"
                      value={formData.latitude}
                      onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
                    />
                    <Input
                      label="Longitude"
                      type="number"
                      placeholder="-84.0907"
                      value={formData.longitude}
                      onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
                    />
                  </div>
                  <div className="bg-accent/50 p-4 rounded-xl border border-border">
                    <p className="text-sm text-muted-foreground mb-2">📍 Tip: Enable location services for automatic coordinates</p>
                    <Button variant="outline" size="sm">Use Current Location</Button>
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
                    <h2 className="text-xl">Condition</h2>
                    <p className="text-sm text-muted-foreground">What is the sloth's condition?</p>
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
                            {condition.value === "healthy" && "Sloth appears healthy and active"}
                            {condition.value === "injured" && "Sloth shows signs of injury"}
                            {condition.value === "urgent" && "Sloth needs immediate rescue"}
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
                    <h2 className="text-xl">Photo</h2>
                    <p className="text-sm text-muted-foreground">Add a photo to help identify the sloth</p>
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
                          <p className="text-sm text-muted-foreground mt-1">Click to change</p>
                        </div>
                      ) : (
                        <div>
                          <Camera className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                          <p className="font-medium">Click to upload a photo</p>
                          <p className="text-sm text-muted-foreground mt-1">PNG, JPG up to 10MB</p>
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
                  <h2 className="text-xl mb-2">Additional Details</h2>
                  <p className="text-sm text-muted-foreground">Any other information that might be helpful</p>
                </div>

                <Textarea
                  label="Description"
                  placeholder="Describe the situation, behavior, or any other relevant details..."
                  rows={6}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />

                <div className="mt-6 p-4 bg-accent/50 rounded-xl border border-border">
                  <h3 className="font-medium mb-2">Report Summary</h3>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>📍 Location: {formData.location || "Not specified"}</p>
                    <p>🩺 Condition: {formData.condition ? conditions.find(c => c.value === formData.condition)?.label : "Not specified"}</p>
                    <p>📷 Photo: {formData.photo ? "Attached" : "None"}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex gap-3 mt-8">
            {step > 1 && (
              <Button variant="outline" onClick={handleBack} className="flex-1">
                <ChevronLeft className="w-4 h-4" />
                Back
              </Button>
            )}
            {step < 4 ? (
              <Button onClick={handleNext} className="flex-1">
                Next
                <ChevronRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} loading={loading} className="flex-1">
                Submit Report
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
