"use client"
import { useEffect, useMemo, useState } from "react"
import { ArrowUpRight, Github, Search, ChevronDown, RotateCcw, ArrowRight } from "lucide-react"
import { SelectedProjects } from "@/components/selected-projects"

type Project = {
  title: string
  category: string
  description: string
  stack: string[]
  github?: string
  status: string
  featured: boolean
}

const projects: Project[] = [
  { title: "FIRMAVEX", category: "Embedded & Firmware", description: "I'm building a desktop environment for firmware testing and debugging. It combines QEMU emulation, GDB, Verilog simulation and automated tests for ARM and RISC-V targets.", stack: ["Python","PySide6","QEMU","GDB","ARM Cortex-M3","RISC-V","Verilog","Icarus Verilog"], github: "https://github.com/mtalhak003/FIRMAVEX", status: "In development", featured: true },
  { title: "LeafPulse", category: "Embedded & Firmware", description: "My team and I built an AIoT greenhouse with ESP32 sensors and a Raspberry Pi 4. It uses NDVI to monitor plant health and automates irrigation, ventilation, lighting and shading. We won first place at the UET FYP Exhibition in 2026, and the research is ongoing.", stack: ["ESP32","Raspberry Pi 4","IoT","Edge AI","Firebase"], status: "Ongoing research", featured: true },
  { title: "Arduino Reverse Parking Sensor", category: "Embedded & Firmware", description: "An Arduino prototype that uses an ultrasonic sensor and a buzzer to warn drivers when an obstacle is nearby.", stack: ["Arduino UNO","HC-SR04","Embedded C/C++","Buzzer"], github: "https://github.com/mtalhak003/Arduino-Car-Reverse-Parking-Sensor-Project", status: "Project", featured: false },
  { title: "Intelligent Soil-Based Irrigation", category: "Embedded & Firmware", description: "An Arduino irrigation controller that switches a water pump on or off based on soil moisture.", stack: ["Arduino UNO","Soil-moisture sensor","Embedded control"], github: "https://github.com/mtalhak003/Intelligent-Soil-Based-Irrigation-System-using-Arduino-UNO", status: "Project", featured: false },
  { title: "YOLOv8 Weed Detection", category: "AI & Machine Learning", description: "I trained a YOLOv8 model to detect weeds in agricultural images.", stack: ["Python","Ultralytics YOLOv8","Object detection"], github: "https://github.com/mtalhak003/Ultralytics-YOLOv8-Custom-Trained-Model-Weed-Detection-", status: "Project", featured: true },
  { title: "AI-Agri Smart Greenhouse", category: "AI & Machine Learning", description: "Research and development on machine learning for greenhouse monitoring and control.", stack: ["Machine Learning","IoT","Smart Agriculture"], status: "Private repository", featured: true },
  { title: "Agri IoT Machine Learning Models", category: "AI & Machine Learning", description: "Machine learning experiments using greenhouse data to study growing conditions.", stack: ["Machine Learning","IoT","Agriculture"], github: "https://github.com/mtalhak003/agri-iot-machine-learning-models-", status: "Project", featured: false },
  { title: "ML Model for Agriculture", category: "AI & Machine Learning", description: "Agricultural machine learning experiments. The repository contains the work in progress.", stack: ["Machine Learning","Agriculture"], github: "https://github.com/mtalhak003/ML-Model-for-Agri", status: "Repository", featured: false },
  { title: "ParthAI", category: "AI & Machine Learning", description: "Our published study compares YOLO11n with RF-DETR Small for detecting Parthenium weeds in photographs from real agricultural fields.", stack: ["Python","YOLO11n","RF-DETR","Computer Vision","Object Detection"], status: "Published", featured: true },
  { title: "CROSS-OS BRIDGE", category: "Software Engineering", description: "A multithreaded client-server system built for an operating systems lab. It handles simultaneous socket connections, shared resources and server shutdown.", stack: ["Socket programming","Multithreading","Winsock","Systems programming"], github: "https://github.com/mtalhak003/CROSS-OS-BRIDGE", status: "Project", featured: true },
  { title: "Text Editor", category: "Software Engineering", description: "A simple application for editing text.", stack: ["Application development"], github: "https://github.com/mtalhak003/Text-Editor-", status: "Project", featured: false },
  { title: "Boggle", category: "Software Engineering", description: "A word-search game that finds words in a grid of randomly arranged letters.", stack: ["Algorithms","Word search","Game logic"], github: "https://github.com/mtalhak003/Boggle", status: "Project", featured: false },
  { title: "Calculator", category: "Software Engineering", description: "A calculator for basic arithmetic operations.", stack: ["Programming fundamentals"], github: "https://github.com/mtalhak003/Calculator", status: "Project", featured: false },
  { title: "Alfurqan Learning Management System", category: "Web & Full-Stack", description: "A learning management system with a Next.js frontend and a separate backend.", stack: ["Next.js","React","Full-stack development"], status: "Private repositories", featured: true },
  { title: "EduPort: Online Learning Platform", category: "Web & Full-Stack", description: "A website where learners can browse free and paid courses across different subjects.", stack: ["Web development","Course catalog","E-learning"], github: "https://github.com/mtalhak003/eduport", status: "Project", featured: true },
  { title: "Laravel Online Learning Platform", category: "Web & Full-Stack", description: "An online learning platform built with Laravel and PHP.", stack: ["PHP","Laravel"], github: "https://github.com/mtalhak003/online-learning-platform", status: "Project", featured: false },
  { title: "Asmani Cosmetics", category: "Web & Full-Stack", description: "A website for a cosmetics business.", stack: ["Web development"], github: "https://github.com/mtalhak003/Asmani-Cosmetics", status: "Project", featured: false },
  { title: "Weather App", category: "Web & Full-Stack", description: "A web app for viewing weather information.", stack: ["Web application"], github: "https://github.com/mtalhak003/wheater-app", status: "Project", featured: false },
  { title: "Portfolio Website", category: "Web & Full-Stack", description: "My personal website, built with Next.js, React, TypeScript and Tailwind CSS.", stack: ["Next.js","React","TypeScript","Tailwind CSS"], github: "https://github.com/mtalhak003/MTK-Portfolio", status: "Current site", featured: false },
  { title: "Home IoT Server (Cisco Packet Tracer)", category: "IoT & Automation", description: "A smart home simulation with a central IoT server, connected devices and sensor-controlled lighting.", stack: ["Cisco Packet Tracer","IoT networking","Automation"], github: "https://github.com/mtalhak003/Home-Devices-Connection-with-IoT-Server-using-Cisco-Packet-Tracer", status: "Project", featured: true },
  { title: "Operation Extraction (3D Game)", category: "Games & Interactive", description: "A 3D game project built in Unity.", stack: ["Unity","3D game development"], github: "https://github.com/mtalhak003/OPERATION-EXTRACTION-3D-GAME-Using-UNITY", status: "Project", featured: true },
  { title: "Elevate Pong (SFML Power-Ups)", category: "Games & Interactive", description: "A C++ Pong game with speed, paddle-size and direction-changing power-ups, built using SFML.", stack: ["C++","SFML","OOP"], github: "https://github.com/mtalhak003/SFML-UI-Integration", status: "Project", featured: false },
  { title: "Helicopter Game", category: "Games & Interactive", description: "A helicopter-themed game from my early programming projects.", stack: ["Game development"], github: "https://github.com/mtalhak003/Helicopter-Game", status: "Project", featured: false },
  { title: "Gaming Arena", category: "Games & Interactive", description: "A collection of game development work.", stack: ["Game development"], github: "https://github.com/mtalhak003/Gaming-Arena", status: "Repository", featured: false },
  { title: "Ping Pong Ball Game", category: "Games & Interactive", description: "A Pong-style game focused on ball movement and paddle controls.", stack: ["Game logic"], github: "https://github.com/mtalhak003/Ping-Pong-Ball-Game", status: "Project", featured: false },
]

const categories = [
  "Embedded & Firmware",
  "AI & Machine Learning",
  "Software Engineering",
  "Web & Full-Stack",
  "IoT & Automation",
  "Games & Interactive",
  "All Projects",
]


const projectDetails: Record<string, { challenge: string; approach: string; highlights: string[] }> = {
  "FIRMAVEX": {
    challenge: "Verifying firmware across architectures and tracing failures consistently can require several disconnected tools.",
    approach: "The desktop tool brings emulation, debugging, HDL simulation and automated testing into the same workspace.",
    highlights: ["ARM Cortex-M3 and RISC-V execution support", "QEMU and GDB integration", "Icarus Verilog simulation and repeatable tests"],
  },
  "LeafPulse": {
    challenge: "Greenhouse monitoring and environmental control involve sensor data, edge processing, and actuator responses.",
    approach: "ESP32 nodes collect sensor readings. The Raspberry Pi handles processing and greenhouse control.",
    highlights: ["ESP32 environmental sensing", "Raspberry Pi 4 edge processing", "Automated greenhouse climate and irrigation control"],
  },
  "YOLOv8 Weed Detection": {
    challenge: "Identifying weeds in agricultural imagery is a computer-vision problem with real-world variability.",
    approach: "A custom-trained YOLOv8 model detects weeds in field images.",
    highlights: ["Custom object-detection training", "Agricultural image analysis", "Potential precision-agriculture applications"],
  },
  "CROSS-OS BRIDGE": {
    challenge: "Multiple connected clients must share limited resources without losing control of server behavior.",
    approach: "Socket connections let multiple clients send requests while the server coordinates shared resources and shutdown.",
    highlights: ["Concurrent client connections", "Tutor and chair resource management", "Controlled server termination"],
  },
  "EduPort: Online Learning Platform": {
    challenge: "Learners need an accessible interface for exploring courses across several disciplines.",
    approach: "The course catalogue lets learners browse courses by subject and access free or paid content.",
    highlights: ["Multi-category course discovery", "Free and paid course offerings", "Education-focused web interface"],
  },
  "Home IoT Server (Cisco Packet Tracer)": {
    challenge: "Connecting and controlling multiple smart-home devices requires coordinated networking and monitoring.",
    approach: "Cisco Packet Tracer simulates a central IoT server connected to home devices.",
    highlights: ["Central IoT server connectivity", "Device monitoring dashboard", "Automated lighting and sensor feedback"],
  },
}

export function ProjectCatalog() {
  const [category, setCategory] = useState("Embedded & Firmware")
  const [search, setSearch] = useState("")
  const [sortBy, setSortBy] = useState("featured")
  const [featuredOnly, setFeaturedOnly] = useState(false)
  const [visibleCount, setVisibleCount] = useState(8)

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim()
    const result = projects.filter((project) =>
      (category === "All Projects" || project.category === category) &&
      (!featuredOnly || project.featured) &&
      (!query || [project.title, project.description, project.category, ...project.stack].join(" ").toLowerCase().includes(query))
    )
    return result.sort((a, b) => sortBy === "alphabetical"
      ? a.title.localeCompare(b.title)
      : sortBy === "category"
        ? a.category.localeCompare(b.category) || a.title.localeCompare(b.title)
        : Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title))
  }, [category, search, sortBy, featuredOnly])

  const clearFilters = () => {
    setCategory("Embedded & Firmware")
    setSearch("")
    setSortBy("featured")
    setFeaturedOnly(false)
    setVisibleCount(8)
  }
  const selectProject = (name: string) => {
    const project = projects.find(p => p.title === name)
    if (!project) return
    setCategory(project.category)
    setSearch(project.title)
    setSortBy("featured")
    setFeaturedOnly(false)
    setVisibleCount(8)
  }

  useEffect(() => {
    const name = new URLSearchParams(window.location.search).get("project")
    if (name) selectProject(name)
  }, [])
  const activeFilters = category !== "Embedded & Firmware" || search !== "" || featuredOnly || sortBy !== "featured"

  return (
    <section id="projects" className="relative overflow-hidden project-catalog-section px-4 pb-20 pt-12">
      <div className="container relative z-10 mx-auto max-w-6xl">
        <div className="mb-16">
          <h2 className="mb-7 text-3xl font-bold tracking-tight md:text-4xl">Featured projects</h2>
          <SelectedProjects onSelect={selectProject} />
        </div>

        <div id="project-gallery" className="scroll-mt-24">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h3 className="text-2xl font-bold tracking-tight">All projects</h3>
            </div>
            {activeFilters && <button onClick={clearFilters} className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 hover:underline text-cyan-200"><RotateCcw className="h-4 w-4" /> Reset filters</button>}
          </div>
          <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {categories.map((item) => {
              const count = item === "All Projects" ? projects.length : projects.filter(p => p.category === item).length
              return (
                <button key={item} onClick={() => { setCategory(item); setVisibleCount(8) }} aria-pressed={category === item}
                  className="project-filter rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                  {item} <span className="project-filter-count ml-1">{count}</span>
                </button>
              )
            })}
          </div>

          <div className="mb-7 grid gap-3 md:grid-cols-[minmax(0,1fr)_auto_auto] md:items-center">
            <label className="relative block">
              <Search aria-hidden="true" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <span className="sr-only">Search projects and technologies</span>
              <input type="search" value={search} onChange={e => { setSearch(e.target.value); setVisibleCount(8) }} placeholder="Search project, language, framework..."
                className="project-control w-full rounded-lg py-3 pl-10 pr-3 text-sm outline-none" />
            </label>
            <label className="project-control inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm">
              <input type="checkbox" checked={featuredOnly} onChange={e => { setFeaturedOnly(e.target.checked); setVisibleCount(8) }} className="accent-cyan-600" />
              Featured only
            </label>
            <label className="flex items-center gap-2 text-sm">
              <span className="sr-only">Sort projects</span>
              <select aria-label="Sort projects" value={sortBy} onChange={e => setSortBy(e.target.value)}
                className="project-control w-full rounded-lg px-4 py-3 text-sm">
                <option value="featured">Featured first</option>
                <option value="alphabetical">Name (A to Z)</option>
                <option value="category">Category</option>
              </select>
            </label>
          </div>

          <p role="status" aria-live="polite" className="mb-5 text-sm text-slate-400">Showing {Math.min(filtered.length, visibleCount)} of {filtered.length} projects</p>
          <div className="grid gap-6 md:grid-cols-2">
            {filtered.slice(0, visibleCount).map(project => (
              <article key={project.title} className="project-card group flex h-full flex-col overflow-hidden rounded-xl transition-all">
                <div className="project-card-header flex flex-wrap items-center justify-between gap-2 px-6 py-3.5">
                  <span className="project-category-label text-xs font-semibold">{project.category}</span>
                  {!["Project", "Repository"].includes(project.status) && <span className="project-status rounded-full px-2.5 py-1 text-xs font-medium">{project.status}</span>}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <h4 className="text-xl font-bold text-white dark:text-white">{project.title}</h4>
                  </div>
                  <p className="mb-5 leading-relaxed text-slate-300 dark:text-gray-300">{project.description}</p>
                  <div className="mb-5 mt-auto">
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map(tech => <span key={tech} className="project-tech-tag rounded-md px-2.5 py-1 text-xs font-medium">{tech}</span>)}
                    </div>
                  </div>
                  {projectDetails[project.title] && (
                    <details className="project-detail-panel mb-5 rounded-xl">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 text-sm font-semibold text-white dark:text-white">
                        <span>How it works</span>
                        <ChevronDown className="h-4 w-4" />
                      </summary>
                      <div className="project-detail-content space-y-3 border-t p-4 text-sm text-slate-300 dark:text-gray-300">
                        <p>{projectDetails[project.title].approach}</p>
                        <div><p className="mb-1 font-semibold text-white dark:text-white">Features</p><ul className="list-inside list-disc space-y-1">{projectDetails[project.title].highlights.map(h => <li key={h}>{h}</li>)}</ul></div>
                      </div>
                    </details>
                  )}
                  {project.title === "ParthAI" && <a href="https://journals.iub.edu.pk/index.php/JCIS/article/view/5054" target="_blank" rel="noopener noreferrer" className="mb-2 text-cyan-300 hover:underline">Read publication ↗</a>}{project.github ? <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 font-semibold text-cyan-300 hover:underline text-cyan-200"><Github className="h-4 w-4" /> View on GitHub <ArrowUpRight className="h-4 w-4" /></a>
                  : project.title === "LeafPulse" ? <a href="/publications#ongoing-research" className="text-sm font-semibold text-cyan-300 hover:underline">Read about the research <ArrowUpRight className="inline h-4 w-4" /></a> : project.status.includes("Private") ? <span className="text-sm text-slate-400">Private repository</span> : null}
                </div>
              </article>
            ))}
          </div>
          {filtered.length === 0 && <div className="rounded-2xl border border-dashed border-[#36516c] py-12 text-center border-[#36516c]"><Search className="mx-auto mb-3 h-6 w-6 text-slate-400" /><p className="mb-3 text-slate-400">No matching projects found.</p><button className="font-semibold text-cyan-300 text-cyan-200" onClick={clearFilters}>Clear filters</button></div>}
          {filtered.length > visibleCount && <div className="mt-10 text-center"><button onClick={() => setVisibleCount(n => n + 8)} className="project-load-more inline-flex items-center gap-2 rounded-xl px-7 py-3 font-semibold transition-colors">Load more projects <ArrowRight className="h-4 w-4" /></button></div>}
        </div>
      </div>
    </section>
  )
}
