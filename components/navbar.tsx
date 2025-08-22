"use client"

import { Button } from "@/components/ui/button"
import { ModeToggle } from "@/components/mode-toggle"
import Link from "next/link"

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 animate-fade-in-down">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4">
        <Link href="/">
          <div className="group flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-all duration-300 hover:bg-accent hover:text-accent-foreground hover:rotate-12">
            {/* SVG desde /public/icons/logo.svg */}
            <img
              src="/logo.svg"
              alt="SOPS Center"
              className="h-6 w-6 object-contain transition-transform duration-300 group-hover:scale-110"
            />
          </div>
        </Link>
        {/* Navigation Actions */}
        <div className="flex items-center space-x-4 animate-slide-in-right">
          <Button variant="ghost" size="sm" asChild className="transition-all duration-300 hover:scale-105">
            <Link href="/" className="flex items-center">
              <span>Home</span>
            </Link>
          </Button>
          <ModeToggle />
        </div>
      </div>
    </nav>
  )
}
