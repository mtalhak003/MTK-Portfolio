"use client"
import Link from "next/link"
import { ArrowUpRight, ArrowRight, Maximize2, Github } from "lucide-react"

const selected = [
  {
    name: "FIRMAVEX",
    type: "Firmware engineering",
    status: "In development",
    description: "I'm building a desktop tool to test embedded firmware, reproduce failures and debug code across ARM and RISC-V targets.",
    technologies: "Python, QEMU, GDB, Verilog",
    picture: null,
    alt: "",
    href: "https://github.com/mtalhak003/FIRMAVEX",
    action: "GitHub",
  },
  {
    name: "LeafPulse",
    type: "AIoT smart greenhouse",
    status: "Ongoing research",
    description: "My team built a greenhouse that monitors plant health and controls irrigation, ventilation, lighting and shading. It won first place at our 2026 FYP exhibition.",
    technologies: "ESP32, Raspberry Pi, NDVI",
    picture: "/images/leafpulse.png",
    alt: "LeafPulse greenhouse system and sensor architecture",
    href: "/publications#ongoing-research",
    action: "Research",
  },
  {
    name: "ParthAI",
    type: "Computer vision",
    status: "Published research",
    description: "We compared YOLO11n and RF-DETR Small to detect Parthenium weeds in photographs taken under real field conditions.",
    technologies: "Python, YOLO11n, RF-DETR",
    picture: "/images/parth-ai.png",
    alt: "ParthAI weed detection research and evaluation diagram",
    href: "https://journals.iub.edu.pk/index.php/JCIS/article/view/5054",
    action: "Read paper",
  },
] as const

export function SelectedProjects({ onSelect }: { onSelect?: (name: string) => void }) {
  return (
    <div className="selected-project-grid">
      {selected.map(project => (
        <article key={project.name} className="selected-project">
          {project.picture ? (
            <a className="selected-media selected-media-image" href={project.picture} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size ${project.name} diagram`}>
              <img src={project.picture} alt={project.alt} loading="lazy" />
              <span className="selected-zoom"><Maximize2 size={14} aria-hidden="true" /> View diagram</span>
            </a>
          ) : (
            <div className="selected-media firmavex-cover" aria-label="FIRMAVEX project cover">
              <div className="firmavex-cover-content">
                <div className="firmavex-wordmark">FIRMA<span>VEX</span></div>
                <div className="firmavex-cover-subtitle">Firmware verification</div>
                <div className="firmavex-cover-tech"><span>ARM</span><span>RISC-V</span><span>HDL</span></div>
              </div>
            </div>
          )}
          <div className="selected-project-info">
            <div className="selected-project-meta">
              <span>{project.type}</span>
              <span className="selected-project-status">{project.status}</span>
            </div>
            <h3>{project.name}</h3>
            <p className="selected-project-copy">{project.description}</p>
            <p className="selected-project-tech">{project.technologies}</p>
            <div className="selected-project-actions">
              {onSelect ? (
                <a href="#project-gallery" onClick={() => onSelect(project.name)}>Project details <ArrowRight size={16} aria-hidden="true" /></a>
              ) : (
                <Link href={`/work?project=${encodeURIComponent(project.name)}#project-gallery`}>Project details <ArrowRight size={16} aria-hidden="true" /></Link>
              )}
              {project.href.startsWith("/") ? (
                <Link href={project.href}>{project.action} <ArrowUpRight size={15} aria-hidden="true" /></Link>
              ) : (
                <a href={project.href} target="_blank" rel="noopener noreferrer">{project.name === "FIRMAVEX" && <Github size={15} aria-hidden="true" />}{project.action} <ArrowUpRight size={15} aria-hidden="true" /></a>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
