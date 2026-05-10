"use client"

import { motion } from "framer-motion"
import { FadeIn } from "@/components/animations/fade-in"
import { ArrowUpRight } from "lucide-react"

const services = [
  {
    number: "01",
    title: "Website Design",
    description: "Crafting visually stunning and user-centric website designs that elevate your brand presence.",
  },
  {
    number: "02",
    title: "AI Generated Websites",
    description: "Leveraging cutting-edge AI tools to create unique, modern websites with unprecedented efficiency.",
  },
  {
    number: "03",
    title: "Landing Pages",
    description: "High-converting landing pages designed to captivate visitors and drive meaningful actions.",
  },
  {
    number: "04",
    title: "Portfolio Websites",
    description: "Premium portfolio showcases that highlight your work with cinematic elegance and style.",
  },
  {
    number: "05",
    title: "Business Websites",
    description: "Professional business websites that establish credibility and connect with your audience.",
  },
]

export function Services() {
  return (
    <section id="services" className="relative py-32 md:py-40 px-6 md:px-12 lg:px-20 bg-[#fafafa] text-[#0B0B0B]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <FadeIn className="mb-20">
          <span className="text-sm uppercase tracking-[0.3em] text-[#0B0B0B]/50 mb-4 block">
            What I do
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold">
            Services
          </h2>
        </FadeIn>

        {/* Services List */}
        <div className="divide-y divide-[#0B0B0B]/10">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group py-10 md:py-14 cursor-pointer"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
                {/* Number */}
                <span className="text-sm font-medium text-[#0B0B0B]/30 tracking-wider">
                  {service.number}
                </span>

                {/* Title */}
                <h3 className="text-2xl md:text-4xl lg:text-5xl font-semibold flex-1 group-hover:translate-x-4 transition-transform duration-500">
                  {service.title}
                </h3>

                {/* Description - shows on hover for larger screens */}
                <p className="text-[#0B0B0B]/60 max-w-md text-base md:text-lg leading-relaxed md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500">
                  {service.description}
                </p>

                {/* Arrow */}
                <motion.div
                  className="hidden md:flex items-center justify-center w-12 h-12 rounded-full border border-[#0B0B0B]/10 group-hover:border-[#0B0B0B]/30 group-hover:bg-[#0B0B0B] group-hover:text-white transition-all duration-500"
                  whileHover={{ scale: 1.1 }}
                >
                  <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
