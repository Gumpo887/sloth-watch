import { Link } from "react-router";
import { motion } from "motion/react";
import { MapPin, Users, Heart, TrendingUp, ArrowRight } from "lucide-react";
import { Button } from "../components/Button";
import { Card } from "../components/Card";

export default function LandingPage() {
  const stats = [
    { label: "Perezosos rescatados", value: "342", icon: Heart },
    { label: "Voluntarios activos", value: "1,284", icon: Users },
    { label: "Avistamientos reportados", value: "2,156", icon: MapPin },
    { label: "Tasa de éxito", value: "94%", icon: TrendingUp }
  ];

  const features = [
    {
      title: "Reportar avistamientos",
      description: "¿Has visto un perezoso? Repórtalo al instante con ubicación y fotos para ayudar a nuestros equipos de rescate.",
      icon: "📍"
    },
    {
      title: "Seguir rescates",
      description: "Sigue el progreso de tus reportes y descubre cómo tu contribución ayuda a la conservación de la fauna.",
      icon: "🔍"
    },
    {
      title: "Unirse a la comunidad",
      description: "Conecta con voluntarios y centros de rescate dedicados a proteger a los perezosos en su hábitat natural.",
      icon: "🤝"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-accent/30 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-20 pb-16 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="text-8xl mb-6"
          >
            🦥
          </motion.div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 text-foreground">
            Ayuda a salvar a nuestros perezosos
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Únete a miles de voluntarios y centros de rescate que trabajan juntos para proteger y rescatar perezosos en toda la región.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/report">
              <Button size="lg" className="w-full sm:w-auto">
                <MapPin className="w-5 h-5" />
                Reportar avistamiento
              </Button>
            </Link>
            <Link to="/map">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Explorar mapa
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <Card className="p-6 text-center">
                  <Icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                  <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </Card>
              </motion.div>
            );
          })}
        </motion.section>

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-center mb-12">Cómo funciona</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + index * 0.1 }}
              >
                <Card hover className="p-8 h-full">
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="pb-20"
        >
          <Card className="p-12 text-center bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 border-primary/20">
            <h2 className="text-3xl font-bold mb-4">¿Listo para marcar la diferencia?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Cada reporte nos ayuda a responder más rápido y a salvar más vidas. Únete hoy a nuestra comunidad de voluntariado.
            </p>
            <Link to="/report">
              <Button size="lg">
                Empezar
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </Card>
        </motion.section>
      </div>
    </div>
  );
}
