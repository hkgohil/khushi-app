"use client"

import { motion } from "framer-motion"
import { MessageCircle } from "lucide-react"

export default function FloatingButton() {
  const handleWhatsApp = () => {
    const phoneNumber = "9714015162"
    const message = encodeURIComponent(
      "Hi Mayur! I'm interested in your custom blouse services. Can I get more information?",
    )
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank")
  }

  return (
    <motion.button
      onClick={handleWhatsApp}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-30 bg-accent text-accent-foreground p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
      aria-label="Contact Khushi on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </motion.button>
  )
}
