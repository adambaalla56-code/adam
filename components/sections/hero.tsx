"use client"

import { motion } from "framer-motion"
import { MagneticButton } from "@/components/animations/magnetic-button"
import { FloatingObject } from "@/components/animations/floating-object"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 md:px-12 lg:px-20">
      {/* Background Effects */}
      <div className="blur-gradient-1 -top-40 -left-40" />
      <div className="blur-gradient-2 -bottom-40 -right-40" />
      
      {/* Floating particles */}
      <motion.div
        animate={{ y: [0, -10, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-purple-400/50"
      />
      <motion.div
        animate={{ y: [0, 10, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        className="absolute top-1/3 right-1/3 w-1 h-1 rounded-full bg-blue-400/50"
      />
      <motion.div
        animate={{ y: [0, -15, 0], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, delay: 2 }}
        className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 rounded-full bg-cyan-400/50"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-8 items-center pt-24 lg:pt-0">
        {/* Left Content */}
        <div className="flex flex-col gap-8">
          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-[clamp(2.5rem,8vw,7rem)] font-black uppercase leading-[0.9] tracking-tight"
          >
            <span className="block">I Create</span>
            <span className="block gradient-text">Modern</span>
            <span className="block">AI Websites</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-foreground/60 max-w-lg leading-relaxed"
          >
            Web designer focused on building futuristic digital experiences with AI-powered creativity.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <MagneticButton className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 text-white font-medium tracking-wide overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(168,85,247,0.4)]">
              <Link href="#projects" className="relative z-10">View Projects</Link>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </MagneticButton>
            
            <MagneticButton className="px-8 py-4 rounded-full border border-foreground/20 text-foreground font-medium tracking-wide hover:bg-foreground/5 transition-all duration-300">
              <Link href="#contact">Contact Me</Link>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right Content - Floating Object */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="hidden lg:flex justify-center items-center"
        >
          <FloatingObject />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-foreground/40">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-12 bg-gradient-to-b from-foreground/40 to-transparent"
        />
      </motion.div>
    </section>
  )
}
