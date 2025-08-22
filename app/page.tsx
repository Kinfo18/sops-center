import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MessageSquare, Zap } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background smooth-scroll">
      <Navbar />

      <main className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center justify-center space-y-12 text-center">
          {/* Hero Section */}
          <div className="space-y-6 animate-fade-in">
            <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-6xl animate-fade-in-down">
              SOP's Center
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground animate-fade-in-up animate-stagger-1">
              Centro de procesos optimizados para agentes . Accede rápidamente a los
              procedimientos de Live Chat y Boost Channel.
            </p>
          </div>

          {/* Action Cards */}
          <div className="grid gap-8 md:grid-cols-2 w-full max-w-5xl">
            <Card className="group cursor-pointer transition-all duration-500 hover-lift hover-glow border-2 hover:border-accent/50 animate-slide-in-left animate-stagger-2">
              <CardContent className="p-8 flex flex-col items-center text-center h-full">
                <Link href="/sops-live" className="flex flex-col items-center space-y-6 h-full">
                  <div className="flex items-center justify-center w-20 h-20 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-all duration-300 group-hover:scale-110">
                    <MessageSquare className="h-10 w-10 text-accent transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <div className="space-y-4 flex-1 flex flex-col justify-center">
                  </div>
                  <Button className="w-full transition-all duration-300 group-hover:scale-105 mt-auto" size="lg">
                    Acceder a Live Chat
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="group cursor-pointer transition-all duration-500 hover-lift hover-glow border-2 hover:border-secondary/50 animate-slide-in-right animate-stagger-3">
              <CardContent className="p-8 flex flex-col items-center text-center h-full">
                <a
                  href="https://amgello.github.io/CashCollection/Orders.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center space-y-6 h-full"
                >
                  <div className="flex items-center justify-center w-20 h-20 rounded-full bg-secondary/10 group-hover:bg-secondary/20 transition-all duration-300 group-hover:scale-110">
                    <Zap className="h-10 w-10 text-secondary transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <div className="space-y-4 flex-1 flex flex-col justify-center">
                  </div>
                  <Button
                    variant="secondary"
                    className="w-full transition-all duration-300 group-hover:scale-105 mt-auto"
                    size="lg"
                  >
                    Acceder a Boost Channel
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
