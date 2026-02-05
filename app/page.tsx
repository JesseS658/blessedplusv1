import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { CategoryRow } from "@/components/category-row"
import { heroMovie, categories } from "@/lib/movie-data"

export default function Page() {
  return (
    <main className="min-h-screen w-full overflow-y-auto bg-background pb-20 md:pb-8">
      <Navbar />
      <HeroSection movie={heroMovie} />
      <div className="mt-6 flex flex-col gap-12">
        {categories.map((category) => (
          <CategoryRow key={category.title} category={category} />
        ))}
      </div>
    </main>
  )
}
