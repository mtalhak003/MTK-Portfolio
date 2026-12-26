"use client"

import Link from "next/link"
import { ArrowUpRight, Github, Linkedin, Mail, CalendarDays, FileText, Zap, CircuitBoard, Radio } from "lucide-react"
import { motion } from "framer-motion"

export function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[min(850px,100svh)] items-center overflow-hidden bg-[#070d1b] px-4 pb-24 pt-32 text-white md:min-h-[760px] md:pb-28 md:pt-36">
      <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden="true"
        style={{ backgroundImage: "linear-gradient(rgba(72,101,149,.10) 1px, transparent 1px), linear-gradient(90deg, rgba(72,101,149,.10) 1px, transparent 1px)", backgroundSize: "48px 48px", maskImage: "linear-gradient(to bottom, black, transparent 95%)" }} />
      <div className="pointer-events-none absolute -right-24 top-16 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[95px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-[350px] w-[400px] rounded-full bg-violet-600/10 blur-[90px]" aria-hidden="true" />
      <div className="container relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-6">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-cyan-300">PEC-registered engineer</p>
          <h1 className="mb-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I&apos;m <span className="text-cyan-300">Muhammad<br className="hidden sm:block" /> Talha Khan.</span>
          </h1>
          <h2 className="mb-6 max-w-2xl text-2xl font-semibold text-slate-100 sm:text-3xl">
            Computer Systems Engineer <span className="text-cyan-300">&amp;</span> Researcher
          </h2>
          <div className="mb-5 flex flex-wrap gap-2">{["Embedded Systems","Artificial Intelligence","IoT & AIoT","FPGA & Digital Design","Computer Vision","Web Development","Intelligent Automation","Scientific Computing"].map(domain => <span key={domain} className="rounded-md border border-cyan-300/20 bg-white/5 px-2.5 py-1 text-xs text-slate-200">{domain}</span>)}</div><p className="mb-6 max-w-xl text-base leading-7 text-slate-300">I&apos;m a Computer Systems Engineering graduate from UET Peshawar. I enjoy building hardware, writing software and testing ideas in the lab. My current research looks at computer vision and AIoT for agriculture.</p><div className="mb-6 flex flex-wrap gap-3">{[{name:"Google Scholar",url:"https://scholar.google.com/citations?user=JAImOqcAAAAJ&hl=en"},{name:"ResearchGate",url:"https://www.researchgate.net/profile/Muhammad-Talha-Khan-8"}].map(profile => <a key={profile.name} href={profile.url} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-cyan-300/30 px-4 py-2 text-sm font-semibold text-cyan-300 hover:bg-cyan-300/10">{profile.name} ↗</a>)}</div>
          <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-slate-400" aria-label="Social and contact links">
            <a href="https://github.com/mtalhak003" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" title="GitHub" className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/20 bg-white/5 transition hover:border-cyan-300/60 hover:text-cyan-300"><Github className="h-5 w-5" /></a>
            <a href="https://www.linkedin.com/in/muhammad-talha-khan-730b783aa" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" title="LinkedIn" className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/20 bg-white/5 transition hover:border-cyan-300/60 hover:text-cyan-300"><Linkedin className="h-5 w-5" /></a>
            <a href="mailto:mtalhak9753@gmail.com" aria-label="Email me" title="Email" className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/20 bg-white/5 transition hover:border-cyan-300/60 hover:text-cyan-300"><Mail className="h-5 w-5" /></a>
          </div>
          <div className="mb-7 flex flex-wrap gap-3">
            <a href="https://calendly.com/mtalhak9753/30min" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"><CalendarDays className="h-4 w-4" /> Book a Meeting <ArrowUpRight className="h-4 w-4" /></a>
            <Link href="/documents/mtalha-khan-resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-cyan-300/40 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-300 hover:bg-white/10"><FileText className="h-4 w-4" /> View Resume</Link>
          </div>
          <div className="relative grid max-w-[530px] grid-cols-2 overflow-hidden rounded-2xl border border-cyan-300/20 bg-gradient-to-br from-[#142841]/95 via-[#102039]/95 to-[#0d192e]/95 p-4 shadow-[0_12px_38px_rgba(0,0,0,.28)] sm:p-5" aria-label="Experience and project statistics">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/55 to-transparent" aria-hidden="true" />
            <div className="flex flex-col items-center justify-center gap-1 px-2 text-center sm:px-4">
              <span className="text-3xl font-extrabold tracking-tight text-cyan-300 sm:text-4xl">1+</span>
              <span className="text-xs font-medium tracking-wide text-slate-200 sm:text-sm">Year Experience</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 border-l border-cyan-300/25 px-2 text-center sm:px-4">
              <span className="text-3xl font-extrabold tracking-tight text-cyan-300 sm:text-4xl">35+</span>
              <span className="text-xs font-medium tracking-wide text-slate-200 sm:text-sm">Projects Done</span>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-300">Open to research collaborations and engineering opportunities.</p></motion.div>

        <motion.div initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: .15 }}
          className="relative mx-auto w-full max-w-[480px] pt-4 lg:pt-0" aria-label="Portrait of Muhammad Talha Khan">
          <div className="pointer-events-none absolute inset-x-[12%] top-[14%] h-[55%] rounded-full bg-cyan-500/10 blur-[90px]" aria-hidden="true" />
          <div className="relative mx-auto w-full max-w-[440px]">
            <img
              src="/images/talha-hero-4k.webp"
              alt="Muhammad Talha Khan standing in a white outfit"
              width={3072}
              height={4096}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="relative block h-auto w-full select-none object-contain"
            />
          </div>
          <div className="relative z-10 mx-auto -mt-8 grid max-w-[405px] grid-cols-3 gap-2 rounded-xl border border-cyan-300/15 bg-[#101b30]/85 p-3 text-center shadow-[0_15px_40px_rgba(0,0,0,.3)] backdrop-blur-md sm:-mt-12 sm:p-4">
            <div><CircuitBoard className="mx-auto mb-1 h-5 w-5 text-cyan-300" /><span className="text-[11px] text-slate-300 sm:text-xs">Firmware</span></div>
            <div><Radio className="mx-auto mb-1 h-5 w-5 text-violet-300" /><span className="text-[11px] text-slate-300 sm:text-xs">IoT Systems</span></div>
            <div><Zap className="mx-auto mb-1 h-5 w-5 text-emerald-300" /><span className="text-[11px] text-slate-300 sm:text-xs">Edge AI</span></div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
