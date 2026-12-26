import { PortfolioFooter } from "@/components/portfolio-footer"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { TechnologyStrip } from "@/components/technology-strip"
import { HomeFeaturedWork } from "@/components/home-featured-work"

export default function Home() {
  return (
    <div className="portfolio-theme min-h-screen bg-[#081121] text-slate-100">
      <Navbar />
      <HeroSection />
      <TechnologyStrip />
      <HomeFeaturedWork />
      <section className="bg-[#0d1930] px-4 py-16 text-center text-white">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-4 text-3xl font-bold">About me</h2>
          <p className="mb-7 leading-8 text-slate-300 text-slate-300">Learn more about my time at UET Peshawar and the SID Lab, my research and the engineering skills I have developed.</p>
          <Link href="/about" className="inline-flex rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-300">Education &amp; experience</Link>
        </div>
      </section>
      <PortfolioFooter />

    </div>
  )
}
