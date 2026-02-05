export interface Movie {
  id: number
  title: string
  year: number
  rating: number
  poster: string
  description?: string
}

const moviePool: Movie[] = [
  { id: 1, title: "The Last Frontier", year: 2025, rating: 4.7, poster: "/posters/poster-1.jpg", description: "In a world torn apart by an interdimensional rift, one scientist must journey through the unknown to save humanity from extinction." },
  { id: 2, title: "Midnight Shadows", year: 2024, rating: 4.3, poster: "/posters/poster-2.jpg", description: "A detective uncovers a web of corruption that stretches from the neon-lit streets to the highest corridors of power." },
  { id: 3, title: "Kingdom of Ash", year: 2025, rating: 4.8, poster: "/posters/poster-3.jpg", description: "An ancient prophecy awakens as a reluctant hero must unite warring kingdoms against a darkness that threatens all realms." },
  { id: 4, title: "The Hollow", year: 2024, rating: 4.1, poster: "/posters/poster-4.jpg", description: "When a family moves into a centuries-old house, they discover the previous occupants never truly left." },
  { id: 5, title: "Tides of Love", year: 2025, rating: 4.5, poster: "/posters/poster-5.jpg", description: "Two strangers meet on a remote island and discover that love can bloom in the most unexpected places." },
  { id: 6, title: "Velocity", year: 2024, rating: 4.4, poster: "/posters/poster-6.jpg", description: "A former street racer must outrun a deadly syndicate across three continents in the race of his life." },
  { id: 7, title: "Beyond the Stars", year: 2025, rating: 4.9, poster: "/posters/poster-7.jpg", description: "A lone astronaut discovers signals from an ancient civilization at the edge of the universe." },
  { id: 8, title: "Laugh Track", year: 2024, rating: 4.0, poster: "/posters/poster-8.jpg", description: "A struggling comedian accidentally becomes an internet sensation and must navigate sudden fame." },
  { id: 9, title: "Fractured", year: 2025, rating: 4.6, poster: "/posters/poster-9.jpg", description: "Reality begins to unravel when a therapist realizes her patients share the same impossible nightmare." },
  { id: 10, title: "Dreamworld", year: 2024, rating: 4.2, poster: "/posters/poster-10.jpg", description: "In a magical realm where imagination becomes reality, a young dreamer must save the world from fading away." },
]

function shuffleAndExtend(base: Movie[], count: number): Movie[] {
  const result: Movie[] = []
  for (let i = 0; i < count; i++) {
    result.push({ ...base[i % base.length], id: i + 1 + Math.random() * 1000 })
  }
  return result
}

export interface Category {
  title: string
  movies: Movie[]
}

export const heroMovie = moviePool[0]

export const categories: Category[] = [
  { title: "Continue Watching", movies: shuffleAndExtend([moviePool[1], moviePool[5], moviePool[8], moviePool[3], moviePool[6], moviePool[0], moviePool[9], moviePool[2], moviePool[7], moviePool[4]], 10) },
  { title: "Trending Now", movies: shuffleAndExtend([moviePool[6], moviePool[0], moviePool[2], moviePool[8], moviePool[4], moviePool[1], moviePool[7], moviePool[3], moviePool[9], moviePool[5]], 10) },
  { title: "Recently Added", movies: shuffleAndExtend([moviePool[9], moviePool[4], moviePool[7], moviePool[1], moviePool[5], moviePool[8], moviePool[0], moviePool[6], moviePool[3], moviePool[2]], 10) },
  { title: "Action Movies", movies: shuffleAndExtend([moviePool[5], moviePool[0], moviePool[1], moviePool[8], moviePool[6], moviePool[3], moviePool[2], moviePool[7], moviePool[4], moviePool[9]], 10) },
  { title: "Comedy Movies", movies: shuffleAndExtend([moviePool[7], moviePool[9], moviePool[4], moviePool[1], moviePool[3], moviePool[5], moviePool[8], moviePool[0], moviePool[6], moviePool[2]], 10) },
  { title: "Drama Series", movies: shuffleAndExtend([moviePool[4], moviePool[8], moviePool[2], moviePool[0], moviePool[9], moviePool[6], moviePool[1], moviePool[5], moviePool[3], moviePool[7]], 10) },
  { title: "Horror Movies", movies: shuffleAndExtend([moviePool[3], moviePool[8], moviePool[1], moviePool[6], moviePool[0], moviePool[9], moviePool[7], moviePool[4], moviePool[2], moviePool[5]], 10) },
  { title: "Science Fiction", movies: shuffleAndExtend([moviePool[0], moviePool[6], moviePool[8], moviePool[9], moviePool[2], moviePool[5], moviePool[3], moviePool[1], moviePool[7], moviePool[4]], 10) },
]
