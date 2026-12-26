import { PortfolioFooter } from "@/components/portfolio-footer"
import Link from "next/link"
import { ArrowUpRight, BookOpen, FileText, Microscope } from "lucide-react"
import { Navbar } from "@/components/navbar"

export const metadata = {
  title: "Research & Publications | Muhammad Talha Khan",
  description: "Research and scholarly work in computer vision, edge AI, and embedded IoT systems by Muhammad Talha Khan.",
}

export default function PublicationsPage() {
  return (
    <main className="portfolio-theme min-h-screen bg-[#081121] text-slate-100">
      <Navbar />
      <header className="relative overflow-hidden border-b border-cyan-300/15 bg-[#091428] px-4 pb-16 pt-32">
        <div className="container mx-auto max-w-6xl">
          <p className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[.2em] text-cyan-300"><BookOpen className="h-4 w-4" /> Research & scholarly work</p>
          <h1 className="mb-5 text-4xl font-bold text-white md:text-5xl">Publications & Research</h1>
          <p className="max-w-3xl leading-8 text-slate-300">My research focuses on computer vision, embedded AI and connected systems, particularly their applications in agriculture.</p>
        </div>
      </header>
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-5xl space-y-7"><div className="mb-6 flex flex-wrap gap-3">{[{name:"Google Scholar",url:"https://scholar.google.com/citations?user=JAImOqcAAAAJ&hl=en"},{name:"ResearchGate",url:"https://www.researchgate.net/profile/Muhammad-Talha-Khan-8"}].map(profile => <a key={profile.name} href={profile.url} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-cyan-300/30 px-4 py-2 text-sm font-semibold text-cyan-300 hover:bg-cyan-300/10">{profile.name} ↗</a>)}</div>
          <article className="rounded-2xl border border-cyan-300/20 bg-[#12233b] p-6 shadow-xl md:p-8">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="publication-status inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1.5 text-xs font-semibold text-emerald-200"><FileText className="h-4 w-4" /> Published journal article</span>
              <span className="text-sm text-slate-400">Journal of Computers and Intelligent Systems (2026)</span>
            </div>
            <h2 className="mb-3 text-2xl font-bold text-white">Comparative Evaluation of YOLO11n and RF-DETR Small for Parthenium Weed Detection in Unconstrained Field Imagery</h2>
            <p className="mb-5 leading-8 text-slate-300">Our study compares two object detection models on field images with varying lighting and complex backgrounds.</p>
            <div className="mb-6 flex flex-wrap gap-2">
              {["Computer Vision","YOLO11n","RF-DETR","Precision Agriculture","Object Detection","Python"].map(tag => <span key={tag} className="publication-tag rounded-md border border-cyan-300/15 bg-cyan-300/5 px-3 py-1.5 text-sm font-medium text-cyan-100">{tag}</span>)}
            </div>
            <p className="text-sm leading-7 text-slate-400">Waseem Ullah Khan, Rehmat Ullah, Muhammad Talha Khan, Muhammad Ahsan, and Muhammad Qasim Usman. Journal of Computers and Intelligent Systems, Vol. 4, No. 3, pp. 520-531.</p>
            <a href="https://journals.iub.edu.pk/index.php/JCIS/article/view/5054" target="_blank" rel="noopener noreferrer" className="mt-5 mr-5 inline-flex items-center gap-2 font-semibold text-cyan-300 hover:underline">Read journal article <ArrowUpRight className="h-4 w-4" /></a><Link href="/work?project=ParthAI#project-gallery" className="mt-5 inline-flex items-center gap-2 font-semibold text-cyan-300 hover:text-cyan-200">View the ParthAI project <ArrowUpRight className="h-4 w-4" /></Link>
          </article>
          <div id="ongoing-research" className="scroll-mt-24 flex items-start gap-4 rounded-xl border border-cyan-300/15 bg-[#0d1930] p-6">
            <Microscope className="mt-1 h-6 w-6 shrink-0 text-cyan-300" />
            <div>
              <h2 className="mb-2 text-lg font-semibold text-white">Ongoing research</h2>
              <p className="leading-7 text-slate-300">My team and I built LeafPulse, a smart greenhouse using ESP32 sensors, Raspberry Pi and NDVI to monitor plant health and control irrigation, ventilation, lighting and shading. It won first place at the 2026 UET FYP Exhibition. We are working on the research manuscript. Explore the <Link href="/work?project=LeafPulse#project-gallery" className="font-semibold text-cyan-300 hover:underline">project portfolio</Link>.</p>
            </div>
          </div>
        </div>
      </section>
      <PortfolioFooter />
    </main>
  )
}
