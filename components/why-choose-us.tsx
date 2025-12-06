"use client"

import { motion } from "framer-motion"
import { CheckCircle2, Clock, Sparkles } from "lucide-react"

const reasons = [
  {
    icon: CheckCircle2,
    title: "Perfect Fit Guarantee",
    description: "Custom measurements ensure a flawless fit every time, tailored just for you.",
  },
  {
    icon: Clock,
    title: "Timely Delivery",
    description: "We respect your schedule with on-time completion promises and dedicated service.",
  },
  {
    icon: Sparkles,
    title: "Custom Embroidery",
    description: "Intricate designs and detailed embellishments tailored to your style preferences.",
  },
]

export default function WhyChooseUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-3">Why Choose Khushi</h2>
          <p className="text-muted-foreground text-lg">Where craftsmanship meets passion</p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <motion.div key={index} variants={itemVariants} className="text-center">
                <div className="flex justify-center mb-4">
                  <Icon className="w-12 h-12 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-foreground mb-3">{reason.title}</h3>
                <p className="text-muted-foreground">{reason.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
