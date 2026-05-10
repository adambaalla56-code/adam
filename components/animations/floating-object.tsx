"use client"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useEffect, useState } from "react"

interface FloatingObjectProps {
  className?: string
}

export function FloatingObject({ className = "" }: FloatingObjectProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  
  const springConfig = { damping: 30, stiffness: 50 }
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2
      const centerY = window.innerHeight / 2
      x.set((e.clientX - centerX) * 0.02)
      y.set((e.clientY - centerY) * 0.02)
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [x, y])

  return (
    <motion.div
      style={{ x: springX, y: springY }}
      className={`relative ${className}`}
    >
      {/* Main sphere */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ 
          duration: 6, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="relative"
      >
        {/* Outer glow */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/30 to-blue-500/30 blur-3xl scale-150" />
        
        {/* Main orb */}
        <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600/40 via-blue-500/30 to-cyan-400/20 backdrop-blur-sm" />
          <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-purple-500/20 via-transparent to-blue-400/20" />
          <div className="absolute inset-8 rounded-full bg-gradient-to-br from-white/5 to-transparent" />
          
          {/* Inner highlights */}
          <div className="absolute top-1/4 left-1/4 w-1/3 h-1/3 rounded-full bg-white/10 blur-xl" />
          <div className="absolute bottom-1/3 right-1/4 w-1/4 h-1/4 rounded-full bg-purple-400/20 blur-lg" />
          
          {/* Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-white/10"
          />
          
          {/* Orbiting particles */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0"
          >
            <div className="absolute top-0 left-1/2 w-2 h-2 -translate-x-1/2 rounded-full bg-purple-400/60" />
            <div className="absolute bottom-0 right-1/4 w-1.5 h-1.5 rounded-full bg-blue-400/60" />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}
