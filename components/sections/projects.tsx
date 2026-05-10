"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { FadeIn } from "@/components/animations/fade-in"
import { ExternalLink } from "lucide-react"

const projects = [
  {
    name: "Nova Studio",
    category: "Creative Agency",
    description: "A bold creative agency website with immersive visuals and cutting-edge interactions.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop",
  },
  {
    name: "Vision AI",
    category: "AI Startup",
    description: "Futuristic landing page for an AI company with dynamic animations and sleek aesthetics.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop",
  },
  {
    name: "Zenith Agency",
    category: "Digital Agency",
    description: "Premium digital agency portfolio showcasing modern web design and development.",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=600&fit=crop",
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  })

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95])
  const y = useTransform(scrollYProgress, [0, 1], [50, -50])

  return (
    <motion.div
      ref={cardRef}
      style={{ scale }}
      className="sticky top-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: index * 0.1 }}
        className="relative rounded-3xl overflow-hidden glass-card gradient-border group"
      >
        <div className="grid lg:grid-cols-2 gap-0">
          {/* Content */}
          <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center order-2 lg:order-1">
            <span className="text-sm uppercase tracking-[0.2em] text-foreground/40 mb-4">
              {project.category}
            </span>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              {project.name}
            </h3>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8 max-w-md">
              {project.description}
            </p>
            <motion.button
              whileHover={{ scale: 1.05, x: 10 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 text-foreground font-medium group/btn"
            >
              <span className="uppercase tracking-widest text-sm">Live Project</span>
              <span className="flex items-center justify-center w-10 h-10 rounded-full border border-foreground/20 group-hover/btn:bg-foreground group-hover/btn:text-background transition-all duration-300">
                <ExternalLink className="w-4 h-4" />
              </span>
            </motion.button>
          </div>

          {/* Image */}
          <div className="relative h-64 lg:h-auto order-1 lg:order-2 overflow-hidden">
            <motion.div
              className="absolute inset-0"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-background/80 lg:via-transparent lg:to-transparent" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Projects() {
  return (
    <section id="projects" className="relative py-32 md:py-40 px-6 md:px-12 lg:px-20 overflow-hidden">
      {/* Background Effects */}
      <div className="blur-gradient-2 top-0 right-0 opacity-30" />
      <div className="blur-gradient-1 bottom-0 left-0 opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <FadeIn className="text-center mb-20">
          <span className="text-sm uppercase tracking-[0.3em] text-foreground/50 mb-4 block">
            Selected Work
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold gradient-text">
            Projects
          </h2>
        </FadeIn>

        {/* Projects Stack */}
        <div className="space-y-8 lg:space-y-[-200px]">
          {projects.map((project, index) => (
            <div key={project.name} className="lg:h-[600px]">
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
