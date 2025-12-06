"use client"

import { useState } from "react"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import BlouseGallery from "@/components/blouse-gallery"
import WhyChooseUs from "@/components/why-choose-us"
import LocationContact from "@/components/location-contact"
import FloatingButton from "@/components/floating-button"
import ImageModal from "@/components/image-modal"

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <BlouseGallery onImageClick={setSelectedImage} />
      <WhyChooseUs />
      <LocationContact />
      <FloatingButton />
      <ImageModal image={selectedImage} onClose={() => setSelectedImage(null)} />
    </main>
  )
}
