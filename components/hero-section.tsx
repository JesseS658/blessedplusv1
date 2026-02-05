import Image from "next/image"
import { Play, Info } from "lucide-react"
import type { Movie } from "@/lib/movie-data"

export function HeroSection({ movie }: { movie: Movie }) {
  return (
    <section className="relative h-[40vh] w-full md:h-[60vh]" aria-label="Featured content">
      <Image
        src={movie.poster === "/posters/poster-1.jpg" ? "/hero-backdrop.jpg" : movie.poster}
        alt={`${movie.title} backdrop`}
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />

      <div className="absolute bottom-8 left-4 z-10 flex max-w-xl flex-col gap-4 md:bottom-16 md:left-8 lg:left-16">
        <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground drop-shadow-lg md:text-5xl lg:text-6xl">
          {movie.title}
        </h1>
        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground md:text-base">
          {movie.description}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-foreground px-6 py-2.5 text-sm font-semibold text-background transition-all hover:bg-foreground/90 hover:scale-105 active:scale-95"
            aria-label={`Play ${movie.title}`}
          >
            <Play className="h-5 w-5 fill-current" />
            Play
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-foreground/30 bg-foreground/10 px-6 py-2.5 text-sm font-semibold text-foreground backdrop-blur-sm transition-all hover:bg-foreground/20 hover:scale-105 active:scale-95"
            aria-label={`More info about ${movie.title}`}
          >
            <Info className="h-5 w-5" />
            More Info
          </button>
        </div>
      </div>
    </section>
  )
}
