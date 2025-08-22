import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Zap, ExternalLink, Clock, TrendingUp, BarChart3 } from "lucide-react"
import Link from "next/link"

const boostProcesses = [
  {
    id: 1,
    title: "Análisis de Métricas de Rendimiento",
    description: "Proceso para evaluar y analizar las métricas clave de rendimiento del equipo",
    category: "Análisis",
    priority: "Alta",
    estimatedTime: "15-20 min",
    drawioUrl: "#", // Aquí irán los links reales de draw.io
    status: "Activo",
  },
  {
    id: 2,
    title: "Optimización de Tiempos de Respuesta",
    description: "Estrategias para reducir los tiempos de respuesta y mejorar la eficiencia",
    category: "Optimización",
    priority: "Crítica",
    estimatedTime: "10-15 min",
    drawioUrl: "#",
    status: "Activo",
  },
  {
    id: 3,
    title: "Implementación de Mejoras Continuas",
    description: "Metodología para implementar mejoras basadas en feedback y datos",
    category: "Mejora",
    priority: "Alta",
    estimatedTime: "20-30 min",
    drawioUrl: "#",
    status: "Activo",
  },
  {
    id: 4,
    title: "Capacitación y Desarrollo del Equipo",
    description: "Proceso para identificar necesidades de capacitación y desarrollo",
    category: "Desarrollo",
    priority: "Media",
    estimatedTime: "30-45 min",
    drawioUrl: "#",
    status: "Activo",
  },
  {
    id: 5,
    title: "Automatización de Procesos Repetitivos",
    description: "Identificación y automatización de tareas repetitivas para mayor eficiencia",
    category: "Automatización",
    priority: "Alta",
    estimatedTime: "25-35 min",
    drawioUrl: "#",
    status: "En Revisión",
  },
  {
    id: 6,
    title: "Monitoreo de Satisfacción del Cliente",
    description: "Sistema de seguimiento y análisis de la satisfacción del cliente",
    category: "Monitoreo",
    priority: "Alta",
    estimatedTime: "10-15 min",
    drawioUrl: "#",
    status: "Activo",
  },
  {
    id: 7,
    title: "Gestión de Recursos y Carga de Trabajo",
    description: "Optimización de la distribución de recursos y carga de trabajo del equipo",
    category: "Gestión",
    priority: "Media",
    estimatedTime: "15-20 min",
    drawioUrl: "#",
    status: "Activo",
  },
  {
    id: 8,
    title: "Reportes Ejecutivos y KPIs",
    description: "Generación de reportes ejecutivos y seguimiento de indicadores clave",
    category: "Reportes",
    priority: "Alta",
    estimatedTime: "20-25 min",
    drawioUrl: "#",
    status: "Activo",
  },
]

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "Crítica":
      return "bg-destructive text-destructive-foreground"
    case "Alta":
      return "bg-secondary text-secondary-foreground"
    case "Media":
      return "bg-accent text-accent-foreground"
    default:
      return "bg-muted text-muted-foreground"
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "Activo":
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
    case "En Revisión":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
    case "Inactivo":
      return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    default:
      return "bg-muted text-muted-foreground"
  }
}

export default function SOPsBoostPage() {
  return (
    <div className="min-h-screen bg-background smooth-scroll">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8 space-y-4 animate-fade-in">
          <div className="flex items-center space-x-3 animate-slide-in-left">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10 transition-all duration-300 hover:bg-secondary/20 hover:scale-110">
              <Zap className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <h1 className="font-serif text-3xl font-bold text-foreground">SOP's Boost Channel</h1>
              <p className="text-muted-foreground">
                Procedimientos de optimización y mejora continua para el equipo Boost
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground animate-fade-in-up animate-stagger-1">
            <div className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span>{boostProcesses.length} procesos de optimización</span>
            </div>
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4" />
              <span>{boostProcesses.filter((sop) => sop.priority === "Crítica").length} procesos críticos</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4" />
              <span>Última actualización: Hoy</span>
            </div>
          </div>
        </div>

        {/* SOPs Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {boostProcesses.map((sop, index) => (
            <Card
              key={sop.id}
              className={`group transition-all duration-500 hover-lift hover-glow hover:scale-[1.02] animate-fade-in-up animate-stagger-${Math.min(index + 1, 6)}`}
            >
              <CardHeader className="space-y-3">
                <div className="flex items-start justify-between">
                  <Badge className={getPriorityColor(sop.priority)} variant="secondary">
                    {sop.priority}
                  </Badge>
                  <Badge className={getStatusColor(sop.status)} variant="outline">
                    {sop.status}
                  </Badge>
                </div>
                <CardTitle className="text-lg font-serif">{sop.title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">{sop.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>{sop.estimatedTime}</span>
                  </span>
                  <Badge variant="outline" className="text-xs">
                    {sop.category}
                  </Badge>
                </div>

                <Button
                  className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors bg-transparent"
                  variant="outline"
                  asChild
                >
                  <Link href={sop.drawioUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Ver Proceso
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Analytics Dashboard Preview */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Card className="bg-gradient-to-br from-secondary/5 to-secondary/10 border-secondary/20 hover-lift animate-fade-in-up animate-stagger-2">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Procesos Optimizados</CardTitle>
              <TrendingUp className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-secondary">24</div>
              <p className="text-xs text-muted-foreground">+12% desde el mes pasado</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20 hover-lift animate-fade-in-up animate-stagger-3">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tiempo Ahorrado</CardTitle>
              <Clock className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">2.4h</div>
              <p className="text-xs text-muted-foreground">Por agente por día</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500/5 to-green-500/10 border-green-500/20 hover-lift animate-fade-in-up animate-stagger-4">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Satisfacción</CardTitle>
              <BarChart3 className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">94.2%</div>
              <p className="text-xs text-muted-foreground">+2.1% este mes</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mt-12 rounded-lg border bg-card p-6 animate-fade-in-up animate-stagger-5">
          <h2 className="mb-4 font-serif text-xl font-semibold text-card-foreground">Herramientas de Optimización</h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
              <TrendingUp className="h-4 w-4" />
              <span>Nuevo Análisis</span>
            </Button>
            <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
              <BarChart3 className="h-4 w-4" />
              <span>Dashboard Completo</span>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/sops-live">Ver SOP's Live</Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
