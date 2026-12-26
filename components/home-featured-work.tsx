import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SelectedProjects } from "@/components/selected-projects"

export function HomeFeaturedWork() {
  return (
    <section id="featured" className="featured-work-section px-4 py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Featured projects</h2>
          <Link href="/work" className="featured-all-link inline-flex items-center gap-2 text-sm font-semibold">
            All projects <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <SelectedProjects />
      </div>
    </section>
  )
}
