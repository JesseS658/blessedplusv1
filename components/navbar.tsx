"use client"

import { useState, useEffect } from "react"
import { Search, Bell, User, Plus } from "lucide-react"
import { RequestDialog } from "./request-dialog"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [showRequestDialog, setShowRequestDialog] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 transition-colors duration-300 md:px-8 lg:px-16 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-lg" : "bg-gradient-to-b from-background/80 to-transparent"
      }`}
      role="banner"
    >
      <div className="flex items-center gap-6">
        <span className="text-2xl font-extrabold tracking-tight text-primary">
          Blessed+
        </span>
        <nav className="hidden items-center gap-4 md:flex" aria-label="Main navigation">
          <a href="#" className="text-sm font-medium text-foreground transition-colors hover:text-muted-foreground">Home</a>
          <a href="#" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">Series</a>
          <a href="#" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">Movies</a>
          <a href="#" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">New & Popular</a>
          <a href="#" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">My List</a>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <button 
          type="button" 
          aria-label="Request Content" 
          onClick={() => setShowRequestDialog(true)}
          className="text-foreground transition-colors hover:text-muted-foreground"
        >
          <Plus className="h-5 w-5" />
        </button>
        <button type="button" aria-label="Search" className="text-foreground transition-colors hover:text-muted-foreground">
          <Search className="h-5 w-5" />
        </button>
        <button type="button" aria-label="Notifications" className="text-foreground transition-colors hover:text-muted-foreground">
          <Bell className="h-5 w-5" />
        </button>
        <button type="button" aria-label="Account" className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <User className="h-4 w-4" />
        </button>
      </div>
      <RequestDialog 
        isOpen={showRequestDialog} 
        onClose={() => setShowRequestDialog(false)} 
      />
    </header>
  )
}
