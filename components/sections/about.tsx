"use client"

import { motion } from "framer-motion"
import { FadeIn } from "@/components/animations/fade-in"
import { AnimatedText } from "@/components/animations/animated-text"
import { GlassCard } from "@/components/animations/glass-card"

const stats = [
  { number: "50+", label: "Projects" },
  { number: "2+", label: "Years Experience" },
  { number: "100%", label: "Modern Design" },
]

export function About() {
  return (
    <section id="about" className="relative py-32 md:py-40 px-6 md:px-12 lg:px-20 overflow-hidden">
      {/* Background Effects */}
      <div className="blur-gradient-1 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-50" />
      
      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <span className="text-sm uppercase tracking-[0.3em] text-foreground/50 mb-4 block">
            Get to know me
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold gradient-text">
            About Me
          </h2>
        </FadeIn>

        {/* Main Content Card */}
        <GlassCard className="p-8 md:p-12 lg:p-16 mb-16">
          <AnimatedText
            text="I design modern and visually powerful websites using AI tools and creative direction. My focus is creating clean, premium, and memorable digital experiences that stand out."
            className="text-xl md:text-2xl lg:text-3xl leading-relaxed text-foreground/80 text-center"
          />
        </GlassCard>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <FadeIn key={stat.label} delay={index * 0.1}>
              <GlassCard 
                className="p-8 text-center gradient-border"
                delay={index * 0.1}
              >
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3, type: "spring", stiffness: 100 }}
                >
                  <span className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text block mb-2">
                    {stat.number}
                  </span>
                  <span className="text-sm uppercase tracking-widest text-foreground/50">
                    {stat.label}
                  </span>
                </motion.div>
              </GlassCard>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Floating decorative elements */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/4 right-10 w-20 h-20 rounded-full bg-gradient-to-br from-purple-500/10 to-blue-500/10 blur-xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        className="absolute bottom-1/4 left-10 w-32 h-32 rounded-full bg-gradient-to-br from-blue-500/10 to-cyan-500/10 blur-xl"
      />
    </section>
  )
}
