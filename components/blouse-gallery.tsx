"use client"

import { motion } from "framer-motion"
import Image from "next/image"

interface BlouseGalleryProps {
  onImageClick: (image: string) => void
}

const galleryItems = [  
  { id: 1, title: "Bridal Work", category: "bridal", image: "/image1.jpeg" },
  { id: 2, title: "Embroidery", category: "embroidery", image: "/image2.jpeg" },
  { id: 3, title: "Fancy Back Design", category: "fancy", image: "/image3.jpeg" },
  { id: 4, title: "Daily Wear", category: "daily", image: "/image4.jpeg" },
  { id: 5, title: "Embroidery", category: "embroidery", image: "/image5.jpeg" },
  { id: 6, title: "Fancy Work", category: "fancy", image: "/image6.jpeg" },
]

export default function BlouseGallery({ onImageClick }: BlouseGalleryProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-3">Our Blouse Collection</h2>
          <p className="text-muted-foreground text-lg">Click on any design to view in detail</p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max"
        >
          {galleryItems.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="group cursor-pointer"
              onClick={() => onImageClick(item.image)}
            >
              <div className="relative overflow-hidden rounded-lg bg-card shadow-md hover:shadow-xl transition-all duration-300">
                <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="font-playfair text-xl font-semibold">{item.title}</p>
                  <p className="text-sm text-white/80 capitalize">{item.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
