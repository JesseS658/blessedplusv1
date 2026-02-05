"use client"

import { useState, useCallback } from "react"
import Image from "next/image"
import { Play, Star, Plus } from "lucide-react"
import type { Movie } from "@/lib/movie-data"
import { RequestDialog } from "./request-dialog"

export function MovieCard({ movie }: { movie: Movie }) {
  const [showOverlay, setShowOverlay] = useState(false)
  const [showRequestDialog, setShowRequestDialog] = useState(false)

  const handleToggle = useCallback(() => {
    setShowOverlay((prev) => !prev)
  }, [])

  return (
    <article
      className="group relative aspect-[2/3] w-[140px] flex-shrink-0 cursor-pointer overflow-hidden rounded-md transition-transform duration-300 will-change-transform md:w-[200px] md:hover:scale-105"
      onMouseEnter={() => setShowOverlay(true)}
      onMouseLeave={() => setShowOverlay(false)}
      onClick={handleToggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          handleToggle()
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`${movie.title} (${movie.year}) - Rating ${movie.rating}`}
    >
      <Image
        src={movie.poster || "/placeholder.svg"}
        alt={movie.title}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 140px, 200px"
        loading="lazy"
      />

      <div
        className={`absolute inset-0 flex flex-col items-center justify-center bg-background/60 backdrop-blur-md transition-opacity duration-300 ${
          showOverlay ? "opacity-100" : "opacity-0 md:group-hover:opacity-100"
        }`}
      >
        <div className="flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation()
              // Play action
            }}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-200 hover:scale-110"
            aria-label={`Play ${movie.title}`}
          >
            <Play className="h-5 w-5 fill-current" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              setShowRequestDialog(true)
            }}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-lg transition-transform duration-200 hover:scale-110"
            aria-label={`Request ${movie.title}`}
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/90 to-transparent p-3">
          <h3 className="truncate text-sm font-semibold text-foreground">
            {movie.title}
          </h3>
          <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-0.5">
              <Star className="h-3 w-3 fill-primary text-primary" />
              {movie.rating}
            </span>
            <span>{movie.year}</span>
          </div>
        </div>
      </div>
      <RequestDialog 
        isOpen={showRequestDialog}
        onClose={() => setShowRequestDialog(false)}
        prefilledTitle={movie.title}
      />
    </article>
  )
}
