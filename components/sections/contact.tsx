"use client"

import { motion } from "framer-motion"
import { FadeIn } from "@/components/animations/fade-in"
import { MagneticButton } from "@/components/animations/magnetic-button"
import { Instagram } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="relative py-32 md:py-40 px-6 md:px-12 lg:px-20 overflow-hidden">
      {/* Background Effects */}
      <div className="blur-gradient-1 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-60" />
      <div className="blur-gradient-2 bottom-0 right-1/4 opacity-40" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Section Header */}
        <FadeIn>
          <span className="text-sm uppercase tracking-[0.3em] text-foreground/50 mb-4 block">
            Get in touch
          </span>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8">
            <span className="gradient-text">{"Let's Work"}</span>
            <br />
            Together
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="text-xl md:text-2xl text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Ready to build a futuristic and premium website?
          </p>
        </FadeIn>

        {/* Contact Button */}
        <FadeIn delay={0.3}>
          <div className="inline-block">
            <MagneticButton className="group relative">
              <a
                href="https://instagram.com/ad.4m_7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 px-10 py-6 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 text-white font-medium text-lg tracking-wide transition-all duration-500 hover:shadow-[0_0_60px_rgba(168,85,247,0.5)]"
              >
                <Instagram className="w-6 h-6" />
                <span>@ad.4m_7</span>
              </a>
              
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 -z-10" />
            </MagneticButton>
          </div>
        </FadeIn>

        {/* Decorative elements */}
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-4 h-4 rounded-full bg-purple-400/50"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
          className="absolute bottom-1/3 right-1/4 w-3 h-3 rounded-full bg-blue-400/50"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.25, 0.45, 0.25]
          }}
          transition={{ duration: 6, repeat: Infinity, delay: 2 }}
          className="absolute top-1/2 right-1/3 w-2 h-2 rounded-full bg-cyan-400/50"
        />
      </div>
    </section>
  )
}
