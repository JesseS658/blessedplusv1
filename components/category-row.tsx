"use client"

import { useRef, useCallback } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { MovieCard } from "@/components/movie-card"
import type { Category } from "@/lib/movie-data"

export function CategoryRow({ category }: { category: Category }) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = useCallback((direction: "left" | "right") => {
    if (!scrollRef.current) return
    const scrollAmount = scrollRef.current.clientWidth * 0.75
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    })
  }, [])

  return (
    <section className="relative" aria-label={category.title}>
      <h2 className="mb-3 px-4 text-xl font-bold text-foreground md:px-8 lg:px-16">
        {category.title}
      </h2>

      <div className="group/row relative">
        <button
          type="button"
          onClick={() => scroll("left")}
          className="absolute left-0 top-0 z-10 hidden h-full w-10 items-center justify-center bg-background/50 text-foreground opacity-0 backdrop-blur-sm transition-opacity duration-200 md:flex md:group-hover/row:opacity-100"
          aria-label={`Scroll ${category.title} left`}
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        <div
          ref={scrollRef}
          className="scrollbar-hide flex gap-3 overflow-x-auto scroll-smooth px-4 md:px-8 lg:px-16"
          role="list"
          aria-label={`${category.title} movies`}
        >
          {category.movies.map((movie, index) => (
            <div key={`${movie.title}-${index}`} role="listitem">
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scroll("right")}
          className="absolute right-0 top-0 z-10 hidden h-full w-10 items-center justify-center bg-background/50 text-foreground opacity-0 backdrop-blur-sm transition-opacity duration-200 md:flex md:group-hover/row:opacity-100"
          aria-label={`Scroll ${category.title} right`}
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </section>
  )
}
