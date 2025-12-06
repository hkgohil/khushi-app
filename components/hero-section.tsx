"use client"

import { motion } from "framer-motion"

export default function HeroSection() {
  const handleBookAppointment = () => {
    const phoneNumber = "+1234567890"
    const message = encodeURIComponent(
      "Hi Khushi Ladies Tailor! I would like to book an appointment for custom blouse stitching.",
    )
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank")
  }

  return (
    <section className="relative w-full py-16 md:py-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-accent/5" />
        <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
          <pattern id="pattern" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M0,25 Q12.5,0 25,25 T50,25" stroke="currentColor" fill="none" strokeWidth="0.5" />
          </pattern>
          <rect width="100" height="100" fill="url(#pattern)" />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4 md:space-y-6"
        >
          <h2 className="font-playfair text-4xl md:text-6xl font-bold text-foreground text-balance">
            Exquisite Custom Blouses Tailored for You
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            At Khushi Ladies Tailor, we craft perfect-fit blouses with premium stitching and trendy designs. Handcrafted
            with love and attention to detail by Mayurbhai Gohil.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-8 md:mt-12"
        >
          <button
            onClick={handleBookAppointment}
            className="bg-primary text-primary-foreground px-8 py-3 md:px-10 md:py-4 rounded-full text-base md:text-lg font-semibold hover:bg-primary/90 active:scale-95 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Book an Appointment
          </button>
        </motion.div>
      </div>
    </section>
  )
}
