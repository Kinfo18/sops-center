import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { MessageSquare } from "lucide-react"
import Link from "next/link"

export default function SOPsLivePage() {
  return (
    <div className="min-h-screen bg-background smooth-scroll">
      <Navbar />

      <main className="container mx-auto px-4 py-16 flex flex-col items-center justify-center relative">
        {/* Botón "Volver" en la esquina superior izquierda */}
        <div className="absolute left-4 top-6">
          <Button
            asChild
            size="sm"
            className="bg-green-600 text-white hover:bg-green-700 focus:ring-2 focus:ring-green-300 transition-all duration-200"
          >
            <Link href="/">Volver</Link>
          </Button>
        </div>

        {/* Título */}
        <div className="mb-10 text-center animate-fade-in-down">
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
            PROCESOS LIVE CHAT
          </h1>
        </div>

        {/* Botones centrados (PRE primero, luego POST, luego CROSS) */}
        <div className="grid gap-6 md:grid-cols-3 w-full max-w-3xl justify-center">
          <Button
            asChild
            size="lg"
            className="h-20 flex-col space-y-2 bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <Link href="/sops-live/pre-pickup" className="flex flex-col items-center">
              <MessageSquare className="h-6 w-6" />
              <span className="font-semibold">PRE PICKUP</span>
            </Link>
          </Button>

          <Button
            asChild
            size="lg"
            className="h-20 flex-col space-y-2 bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <Link href="/sops-live/post-pickup" className="flex flex-col items-center">
              <MessageSquare className="h-6 w-6" />
              <span className="font-semibold">POST PICKUP</span>
            </Link>
          </Button>

          <Button
            asChild
            size="lg"
            className="h-20 flex-col space-y-2 bg-gradient-to-br from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <Link href="/sops-live/cross" className="flex flex-col items-center">
              <MessageSquare className="h-6 w-6" />
              <span className="font-semibold">CROSS</span>
            </Link>
          </Button>
        </div>
      </main>
    </div>
  )
}
