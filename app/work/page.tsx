import { PortfolioFooter } from "@/components/portfolio-footer"
import { Navbar } from "@/components/navbar"
import { ProjectCatalog } from "@/components/project-catalog"

export const metadata = {
  title: "Projects | Muhammad Talha Khan",
  description: "Projects in embedded systems, firmware, IoT, computer vision, web development and automation by Muhammad Talha Khan.",
}

export default function WorkPage() {
  return (
    <main className="portfolio-theme min-h-screen bg-[#081121] text-slate-100">
      <Navbar />
      <header className="work-page-header px-4 pb-10 pt-28 md:pt-32">
        <div className="container mx-auto max-w-6xl">
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">Work &amp; projects</h1>
          <p className="max-w-2xl text-base leading-7 md:text-lg">From testing firmware and building connected devices to training computer vision models and developing web applications. Here&apos;s what I&apos;ve been working on.</p>
        </div>
      </header>
      <ProjectCatalog />
      <PortfolioFooter />
    </main>
  )
}
