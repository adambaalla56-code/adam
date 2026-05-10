"use client"

import { motion } from "framer-motion"
import { Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative py-10 px-6 md:px-12 lg:px-20 border-t border-foreground/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xl font-bold tracking-[0.3em] text-foreground"
          >
            ADAM
          </motion.span>

          {/* Credit */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-sm text-foreground/50 tracking-wide"
          >
            Designed with AI & Creativity
          </motion.p>

          {/* Social */}
          <motion.a
            href="https://instagram.com/ad.4m_7"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.1 }}
            className="flex items-center justify-center w-10 h-10 rounded-full border border-foreground/20 text-foreground/70 hover:text-foreground hover:border-foreground/40 transition-colors"
          >
            <Instagram className="w-4 h-4" />
          </motion.a>
        </div>
      </div>
    </footer>
  )
}
