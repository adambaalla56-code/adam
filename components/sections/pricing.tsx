"use client"

import { motion } from "framer-motion"
import { FadeIn } from "@/components/animations/fade-in"
import { GlassCard } from "@/components/animations/glass-card"
import { MagneticButton } from "@/components/animations/magnetic-button"
import { Check, Sparkles } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "$99",
    description: "Perfect for small projects",
    features: [
      "Simple landing page",
      "Responsive design",
      "Modern UI",
    ],
    featured: false,
  },
  {
    name: "Professional",
    price: "$249",
    description: "Most popular choice",
    features: [
      "Multi-section website",
      "Premium animations",
      "AI-generated visuals",
    ],
    featured: true,
  },
  {
    name: "Luxury",
    price: "$499",
    description: "Full cinematic experience",
    features: [
      "Cinematic experience",
      "Full premium UI/UX",
      "Advanced motion design",
      "Priority delivery",
    ],
    featured: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="relative py-32 md:py-40 px-6 md:px-12 lg:px-20 overflow-hidden">
      {/* Background Effects */}
      <div className="blur-gradient-1 top-1/2 left-1/4 -translate-y-1/2 opacity-40" />
      <div className="blur-gradient-2 top-1/2 right-1/4 -translate-y-1/2 opacity-40" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <FadeIn className="text-center mb-20">
          <span className="text-sm uppercase tracking-[0.3em] text-foreground/50 mb-4 block">
            Investment
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold gradient-text">
            Pricing
          </h2>
        </FadeIn>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className={`relative ${plan.featured ? "md:-mt-8 md:mb-[-2rem]" : ""}`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <span className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 text-white text-xs font-medium uppercase tracking-wider">
                    <Sparkles className="w-3 h-3" />
                    Popular
                  </span>
                </div>
              )}
              
              <GlassCard
                className={`p-8 lg:p-10 h-full flex flex-col ${
                  plan.featured 
                    ? "gradient-border bg-gradient-to-b from-purple-500/10 to-blue-500/10" 
                    : ""
                }`}
                hover={true}
              >
                {/* Plan Name */}
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                <p className="text-foreground/50 text-sm mb-6">{plan.description}</p>

                {/* Price */}
                <div className="mb-8">
                  <span className="text-5xl lg:text-6xl font-bold gradient-text">
                    {plan.price}
                  </span>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-10 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <span className="flex items-center justify-center w-5 h-5 rounded-full bg-gradient-to-r from-purple-500/20 to-blue-500/20">
                        <Check className="w-3 h-3 text-foreground" />
                      </span>
                      <span className="text-foreground/70">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <MagneticButton
                  className={`w-full py-4 rounded-full font-medium tracking-wide transition-all duration-300 ${
                    plan.featured
                      ? "bg-gradient-to-r from-purple-600 to-blue-500 text-white hover:shadow-[0_0_40px_rgba(168,85,247,0.4)]"
                      : "border border-foreground/20 text-foreground hover:bg-foreground/5"
                  }`}
                >
                  Get Started
                </MagneticButton>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
